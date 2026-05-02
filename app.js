(function(){
  // Simple SPA routing
  const routes = Array.from(document.querySelectorAll('[data-route]'));
  const pages = Array.from(document.querySelectorAll('.page'));
  const fetchBtn = document.getElementById('fetchBtn');

  function routeTo(name){
    pages.forEach(p => p.id === name ? p.classList.remove('hidden') : p.classList.add('hidden'));
    routes.forEach(b => b.classList.toggle('active', b.getAttribute('data-route')===name));
  }

  routes.forEach(btn => btn.addEventListener('click', ()=> routeTo(btn.getAttribute('data-route'))));
  document.querySelectorAll('.cta-row [data-route]').forEach(b=>b.addEventListener('click', e=>routeTo(e.target.getAttribute('data-route'))));

  const readings = [
    { temp: 26.10, humidity: 56.90, gas: 420, light: 322, distance: 806.34, motion: false },
    { temp: 26.10, humidity: 56.90, gas: 411, light: 311, distance: 330.94, motion: false },
    { temp: 26.10, humidity: 56.80, gas: 422, light: 321, distance: 11.75, motion: true },
    { temp: 26.10, humidity: 56.80, gas: 418, light: 319, distance: 806.05, motion: false },
    { temp: 26.10, humidity: 56.90, gas: 418, light: 318, distance: 806.36, motion: false },
    { temp: 26.10, humidity: 56.90, gas: 417, light: 317, distance: 806.41, motion: false },
    { temp: 26.10, humidity: 56.90, gas: 413, light: 315, distance: 330.36, motion: false },
    { temp: 26.10, humidity: 56.90, gas: 411, light: 310, distance: 806.36, motion: true },
    { temp: 26.10, humidity: 56.90, gas: 421, light: 330, distance: 806.02, motion: false },
    { temp: 26.10, humidity: 56.90, gas: 421, light: 330, distance: 806.50, motion: false },
    { temp: 26.80, humidity: 61.50, gas: 836, light: 284, distance: 16.53, motion: false },
    { temp: 26.80, humidity: 61.30, gas: 460, light: 268, distance: 16.65, motion: false },
    { temp: 26.80, humidity: 61.20, gas: 472, light: 301, distance: 16.65, motion: false },
    { temp: 26.80, humidity: 61.20, gas: 467, light: 293, distance: 16.65, motion: false },
    { temp: 26.90, humidity: 61.20, gas: 464, light: 290, distance: 16.65, motion: false },
    { temp: 26.80, humidity: 61.20, gas: 467, light: 295, distance: 16.65, motion: false },
    { temp: 26.80, humidity: 61.20, gas: 464, light: 295, distance: 16.65, motion: false },
    { temp: 26.80, humidity: 61.10, gas: 460, light: 287, distance: 16.65, motion: false },
    { temp: 26.80, humidity: 60.50, gas: 459, light: 312, distance: 330.33, motion: false },
    { temp: 26.80, humidity: 60.40, gas: 471, light: 326, distance: 16.00, motion: false },
    { temp: 26.80, humidity: 60.40, gas: 593, light: 559, distance: 16.02, motion: false },
    { temp: 26.70, humidity: 60.40, gas: 598, light: 566, distance: 16.02, motion: false },
    { temp: 26.80, humidity: 60.40, gas: 620, light: 610, distance: 16.02, motion: false },
    { temp: 26.70, humidity: 60.40, gas: 619, light: 606, distance: 16.02, motion: false },
    { temp: 26.70, humidity: 60.40, gas: 633, light: 633, distance: 16.02, motion: false },
    { temp: 26.70, humidity: 60.40, gas: 466, light: 323, distance: 16.00, motion: false },
    { temp: 26.70, humidity: 60.50, gas: 464, light: 319, distance: 16.02, motion: false }
  ];

  // DOM elements for data
  const els = {
    temp: document.getElementById('temp'),
    humidity: document.getElementById('humidity'),
    light: document.getElementById('light'),
    gas: document.getElementById('gas'),
    distance: document.getElementById('distance'),
    motion: document.getElementById('motion'),
    alertsList: document.getElementById('alertsList')
  };

  function updateUI(data){
    if(!data) return;
    els.temp.textContent = (data.temp==null)?'-- °C':data.temp.toFixed(2) + ' °C';
    els.humidity.textContent = (data.humidity==null)?'-- %':data.humidity.toFixed(2) + ' %';
    els.light.textContent = (data.light==null)?'--':String(data.light);
    els.gas.textContent = (data.gas==null)?'--':String(data.gas);
    els.distance.textContent = (data.distance==null)?'-- cm':data.distance.toFixed(2) + ' cm';
    els.motion.textContent = data.motion ? 'YES' : 'NO';
  }

  function addAlert(text, level){
    const li = document.createElement('li');
    li.textContent = new Date().toLocaleTimeString() + ' — ' + text;
    li.classList.add('alert-item');
    if(level === 'warning') li.style.color = '#ffd166';
    if(level === 'alert') li.style.color = '#ff6666';
    els.alertsList.prepend(li);
    while(els.alertsList.children.length > 8){
      els.alertsList.removeChild(els.alertsList.lastChild);
    }
  }

  function seedAlerts(){
    addAlert('Gas level high at 836', 'alert');
    addAlert('Motion detected in the room', 'alert');
  }

  function fetchNow(){
    const data = readings[Math.floor(Math.random() * readings.length)];
    updateUI(data);
  }

  fetchBtn.addEventListener('click', fetchNow);

  // init
  routeTo('home');
  updateUI(readings[0]);
  seedAlerts();

  // expose for console
  window.MSN = { fetchNow, updateUI, readings };
})();
