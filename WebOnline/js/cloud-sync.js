(function(){
  const CLOUD_CFG_KEY = 'glCloudConfigOverride';

  function getCloudConfig(){
    let local = {};
    try { local = JSON.parse(localStorage.getItem(CLOUD_CFG_KEY) || '{}'); } catch(e){}
    const baseCfg = window.GL_CLOUD_CONFIG || {};
    const url = String(local.supabaseUrl || baseCfg.supabaseUrl || '').trim().replace(/\/rest\/v1\/?$/i, '').replace(/\/+$/, '');
    const key = String(local.supabaseAnonKey || baseCfg.supabaseAnonKey || '').trim();
    return { url, key, enabled: Boolean(url && key && /^https?:\/\//i.test(url)) };
  }

  function saveCloudConfig(url, key){
    const cleanUrl = String(url || '').trim().replace(/\/rest\/v1\/?$/i, '').replace(/\/+$/, '');
    const cleanKey = String(key || '').trim();
    localStorage.setItem(CLOUD_CFG_KEY, JSON.stringify({ supabaseUrl: cleanUrl, supabaseAnonKey: cleanKey }));
    return getCloudConfig();
  }

  async function supaFetch(table, options = {}){
    const cfg = getCloudConfig();
    if(!cfg.enabled) return null;
    const query = options.query ? '?' + options.query : '';
    const ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
    const timer = ctrl ? setTimeout(() => ctrl.abort(), 8000) : null;
    try {
      const headers = {
        'apikey': cfg.key,
        ...(cfg.key.startsWith('eyJ') ? { 'Authorization': 'Bearer ' + cfg.key } : {}),
        'Content-Type': 'application/json',
        ...(options.headers || {})
      };
      const res = await fetch(`${cfg.url}/rest/v1/${table}${query}`, {
        method: options.method || 'GET',
        headers,
        body: options.body ? JSON.stringify(options.body) : undefined,
        signal: ctrl ? ctrl.signal : undefined
      });
      if(!res.ok){
        const errTxt = await res.text().catch(() => '');
        throw new Error(`HTTP ${res.status}: ${errTxt.slice(0, 140)}`);
      }
      if(res.status === 204) return [];
      const text = await res.text();
      return text ? JSON.parse(text) : [];
    } finally {
      if(timer) clearTimeout(timer);
    }
  }

  function rowToAccount(r){
    return {
      username: r.username,
      fullName: r.full_name || r.username,
      displayName: r.display_name || r.full_name || r.username,
      email: r.email || '',
      passDemo: r.pass_demo || '',
      leagueLocality: r.league_locality || 'Lokal',
      serverGroup: r.server_group || 'Wening-01',
      avatar: r.avatar || undefined,
      data: r.data || {},
      summary: r.summary || {},
      createdAt: r.created_at || new Date().toISOString(),
      lastSeen: r.last_seen || new Date().toISOString()
    };
  }

  function accountToRow(a){
    return {
      username: a.username,
      full_name: a.fullName || a.username,
      display_name: a.displayName || a.fullName || a.username,
      email: a.email || '',
      pass_demo: a.passDemo || '',
      league_locality: a.leagueLocality || 'Lokal',
      server_group: a.serverGroup || 'Wening-01',
      avatar: a.avatar || null,
      data: a.data || {},
      summary: a.summary || {},
      created_at: a.createdAt || new Date().toISOString(),
      last_seen: a.lastSeen || new Date().toISOString()
    };
  }

  async function testConnection(){
    const cfg = getCloudConfig();
    if(!cfg.enabled) return { ok: false, message: 'URL atau Anon Key Supabase belum diisi.' };
    try {
      await supaFetch('gl_players', { query: 'select=username&limit=1' });
      return { ok: true, message: 'Koneksi Cloud Online Supabase berhasil terhubung!' };
    } catch(err){
      return { ok: false, message: 'Gagal terhubung: ' + (err.message || String(err)) };
    }
  }

  async function pushAccount(account){
    if(!account || !account.username || !getCloudConfig().enabled) return false;
    try {
      await supaFetch('gl_players', {
        method: 'POST',
        query: 'on_conflict=username',
        headers: { 'Prefer': 'resolution=merge-duplicates,return=minimal' },
        body: accountToRow(account)
      });
      return true;
    } catch(e){
      console.warn('Cloud pushAccount skipped:', e.message);
      return false;
    }
  }

  async function pullAllAccounts(){
    if(!getCloudConfig().enabled) return null;
    try {
      const rows = await supaFetch('gl_players', { query: 'select=*' });
      if(!Array.isArray(rows)) return null;
      const local = (() => { try { return JSON.parse(localStorage.getItem('glLocalAccounts') || '{}'); } catch(e){ return {}; } })();
      rows.forEach(r => {
        const cloudAcc = rowToAccount(r);
        const locAcc = local[cloudAcc.username];
        if(!locAcc){
          local[cloudAcc.username] = cloudAcc;
        } else {
          const cTime = new Date(cloudAcc.lastSeen || 0).getTime();
          const lTime = new Date(locAcc.lastSeen || 0).getTime();
          const cXp = Number(cloudAcc.summary?.xp || cloudAcc.data?.gumbaraXP || 0);
          const lXp = Number(locAcc.summary?.xp || locAcc.data?.gumbaraXP || 0);
          if(cTime >= lTime || cXp > lXp){
            local[cloudAcc.username] = cloudAcc;
          }
        }
      });
      localStorage.setItem('glLocalAccounts', JSON.stringify(local));
      return local;
    } catch(e){
      console.warn('Cloud pullAllAccounts skipped:', e.message);
      return null;
    }
  }

  async function deleteAccountCloud(username){
    if(!username || !getCloudConfig().enabled) return false;
    try {
      await supaFetch('gl_players', { method: 'DELETE', query: 'username=eq.' + encodeURIComponent(username) });
      return true;
    } catch(e){ return false; }
  }

  async function pushResetRequest(req){
    if(!req || !req.id || !getCloudConfig().enabled) return false;
    try {
      await supaFetch('gl_reset_requests', {
        method: 'POST',
        query: 'on_conflict=id',
        headers: { 'Prefer': 'resolution=merge-duplicates,return=minimal' },
        body: {
          id: req.id,
          identifier: req.identifier || '',
          matched_username: req.matchedUsername || '',
          full_name: req.fullName || '',
          email: req.email || '',
          note: req.note || '',
          status: req.status || 'pending',
          temp_password: req.tempPassword || '',
          created_at: req.createdAt || new Date().toISOString(),
          resolved_at: req.resolvedAt || null
        }
      });
      return true;
    } catch(e){ return false; }
  }

  async function pullResetRequests(){
    if(!getCloudConfig().enabled) return null;
    try {
      const rows = await supaFetch('gl_reset_requests', { query: 'select=*&order=created_at.desc' });
      if(!Array.isArray(rows)) return null;
      const mapped = rows.map(r => ({
        id: r.id,
        identifier: r.identifier,
        matchedUsername: r.matched_username || '',
        fullName: r.full_name || r.identifier,
        email: r.email || '',
        note: r.note || '',
        status: r.status || 'pending',
        tempPassword: r.temp_password || '',
        createdAt: r.created_at,
        resolvedAt: r.resolved_at
      }));
      localStorage.setItem('glResetRequests', JSON.stringify(mapped));
      return mapped;
    } catch(e){ return null; }
  }

  window.GL_CLOUD = {
    getCloudConfig,
    saveCloudConfig,
    testConnection,
    pushAccount,
    pullAllAccounts,
    deleteAccountCloud,
    pushResetRequest,
    pullResetRequests
  };
})();
