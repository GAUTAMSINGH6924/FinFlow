const MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const CAT_COLORS = {
  Food:'#e05c5c',Transport:'#5b9ef5',Shopping:'#e0a820',
  Entertainment:'#9b5ef5',Health:'#34b870',Education:'#5bcfe0',
  Bills:'#e06fa0',Salary:'#34b870',Freelance:'#5be0a0',Other:'#888780'
};

let transactions = JSON.parse(localStorage.getItem('ff_txns')||'null') || [
  {id:1,date:'2025-10-05',desc:'Monthly Salary',cat:'Salary',amount:60000,type:'income'},
  {id:2,date:'2025-10-08',desc:'Grocery Shopping',cat:'Food',amount:3200,type:'expense'},
  {id:3,date:'2025-10-12',desc:'Netflix Subscription',cat:'Entertainment',amount:649,type:'expense'},
  {id:4,date:'2025-10-15',desc:'Freelance Project',cat:'Freelance',amount:18000,type:'income'},
  {id:5,date:'2025-10-18',desc:'Electricity Bill',cat:'Bills',amount:2100,type:'expense'},
  {id:6,date:'2025-10-21',desc:'Uber Rides',cat:'Transport',amount:1400,type:'expense'},
  {id:7,date:'2025-10-25',desc:'Medical Checkup',cat:'Health',amount:1800,type:'expense'},
  {id:8,date:'2025-10-28',desc:'Online Course',cat:'Education',amount:2499,type:'expense'},
  {id:9,date:'2025-11-01',desc:'Monthly Salary',cat:'Salary',amount:60000,type:'income'},
  {id:10,date:'2025-11-04',desc:'Restaurant Dinner',cat:'Food',amount:1850,type:'expense'},
  {id:11,date:'2025-11-07',desc:'Amazon Shopping',cat:'Shopping',amount:4200,type:'expense'},
  {id:12,date:'2025-11-10',desc:'Freelance Design',cat:'Freelance',amount:12000,type:'income'},
  {id:13,date:'2025-11-13',desc:'Petrol',cat:'Transport',amount:2800,type:'expense'},
  {id:14,date:'2025-11-17',desc:'Swiggy/Zomato',cat:'Food',amount:920,type:'expense'},
  {id:15,date:'2025-11-20',desc:'Internet Bill',cat:'Bills',amount:999,type:'expense'},
  {id:16,date:'2025-11-25',desc:'Gym Membership',cat:'Health',amount:1500,type:'expense'},
  {id:17,date:'2025-12-01',desc:'Monthly Salary',cat:'Salary',amount:60000,type:'income'},
  {id:18,date:'2025-12-03',desc:'Weekend Outing',cat:'Entertainment',amount:3200,type:'expense'},
  {id:19,date:'2025-12-06',desc:'Grocery Shopping',cat:'Food',amount:2900,type:'expense'},
  {id:20,date:'2025-12-10',desc:'Bonus Income',cat:'Salary',amount:15000,type:'income'},
  {id:21,date:'2025-12-14',desc:'New Shoes',cat:'Shopping',amount:3499,type:'expense'},
  {id:22,date:'2025-12-18',desc:'Electricity Bill',cat:'Bills',amount:2300,type:'expense'},
  {id:23,date:'2025-12-22',desc:'Ola/Uber',cat:'Transport',amount:1100,type:'expense'},
  {id:24,date:'2025-12-26',desc:'Doctor Visit',cat:'Health',amount:800,type:'expense'},
  {id:25,date:'2026-01-01',desc:'Monthly Salary',cat:'Salary',amount:65000,type:'income'},
  {id:26,date:'2026-01-04',desc:'Zepto Groceries',cat:'Food',amount:2650,type:'expense'},
  {id:27,date:'2026-01-08',desc:'Freelance Task',cat:'Freelance',amount:8500,type:'income'},
  {id:28,date:'2026-01-12',desc:'Movie Tickets',cat:'Entertainment',amount:1200,type:'expense'},
  {id:29,date:'2026-01-15',desc:'Mobile Bill',cat:'Bills',amount:499,type:'expense'},
  {id:30,date:'2026-01-20',desc:'Clothing',cat:'Shopping',amount:5200,type:'expense'},
  {id:31,date:'2026-01-24',desc:'Metro Pass',cat:'Transport',amount:600,type:'expense'},
  {id:32,date:'2026-02-01',desc:'Monthly Salary',cat:'Salary',amount:65000,type:'income'},
  {id:33,date:'2026-02-05',desc:'Food Delivery',cat:'Food',amount:1400,type:'expense'},
  {id:34,date:'2026-02-08',desc:'Freelance Project',cat:'Freelance',amount:22000,type:'income'},
  {id:35,date:'2026-02-12',desc:'Books',cat:'Education',amount:890,type:'expense'},
  {id:36,date:'2026-02-15',desc:'Electricity Bill',cat:'Bills',amount:2100,type:'expense'},
  {id:37,date:'2026-02-18',desc:'Cafeteria',cat:'Food',amount:760,type:'expense'},
  {id:38,date:'2026-02-22',desc:'Pharmacist',cat:'Health',amount:680,type:'expense'},
  {id:39,date:'2026-03-01',desc:'Monthly Salary',cat:'Salary',amount:65000,type:'income'},
  {id:40,date:'2026-03-05',desc:'Grocery Run',cat:'Food',amount:3100,type:'expense'},
  {id:41,date:'2026-03-10',desc:'Freelance Invoice',cat:'Freelance',amount:14000,type:'income'},
  {id:42,date:'2026-03-14',desc:'OTT Bundle',cat:'Entertainment',amount:999,type:'expense'},
  {id:43,date:'2026-03-18',desc:'Petrol',cat:'Transport',amount:2400,type:'expense'},
  {id:44,date:'2026-03-22',desc:'Shopping Mall',cat:'Shopping',amount:6800,type:'expense'},
  {id:45,date:'2026-03-28',desc:'Internet Bill',cat:'Bills',amount:999,type:'expense'},
];

let role='viewer', sortField='date', sortDir='desc', currentPage=1;
const PER_PAGE=10;
let editId=null;
let lineChart,pieChart,barChart,insightsPie;

function fmt(n){return'₹'+Math.abs(n).toLocaleString('en-IN')}
function save(){localStorage.setItem('ff_txns',JSON.stringify(transactions))}
function nextId(){return Math.max(0,...transactions.map(t=>t.id))+1}
function showToast(msg){const t=document.getElementById('toast');t.textContent=msg;t.classList.add('show');setTimeout(()=>t.classList.remove('show'),2500)}

function setRole(r){
  role=r;
  document.getElementById('roleBadge').textContent=r==='admin'?'Admin':'Viewer';
  document.getElementById('adminBar').classList.toggle('hidden',r!=='admin');
  document.getElementById('admin-add-btn').style.display=r==='admin'?'':'none';
  document.getElementById('actions-th').style.display=r==='admin'?'':'none';
  renderTxns();
}

function toggleTheme(){
  const d=document.documentElement;
  const dark=d.getAttribute('data-theme')==='dark';
  d.setAttribute('data-theme',dark?'':'dark');
  document.querySelector('.theme-btn').textContent=dark?'☀':'☾';
  localStorage.setItem('ff_theme',dark?'':'dark');
  setTimeout(rebuildCharts,100);
}
(function(){
  const t=localStorage.getItem('ff_theme')||'';
  document.documentElement.setAttribute('data-theme',t);
  if(t==='dark')document.querySelector('.theme-btn').textContent='☾';
})();

function showPage(id,el){
  document.querySelectorAll('.page').forEach(p=>p.classList.remove('active'));
  document.querySelectorAll('.nav-item').forEach(n=>n.classList.remove('active'));
  document.getElementById('page-'+id).classList.add('active');
  if(el)el.classList.add('active');
  if(id==='insights')renderInsights();
}

function calcSummary(){
  const income=transactions.filter(t=>t.type==='income').reduce((s,t)=>s+t.amount,0);
  const expense=transactions.filter(t=>t.type==='expense').reduce((s,t)=>s+t.amount,0);
  const balance=income-expense;
  return{income,expense,balance};
}
function updateCards(){
  const {income,expense,balance}=calcSummary();
  const savings=income>0?Math.round((balance/income)*100):0;
  document.getElementById('card-balance').textContent=fmt(balance);
  document.getElementById('card-income').textContent=fmt(income);
  document.getElementById('card-expense').textContent=fmt(expense);
  document.getElementById('card-savings').textContent=savings+'%';
  document.getElementById('card-balance-trend').textContent=balance>=0?'▲ Positive balance':'▼ Negative balance';
  document.getElementById('card-balance-trend').className='card-trend '+(balance>=0?'trend-up':'trend-down');
  document.getElementById('card-income-trend').textContent='▲ All time earnings';
  document.getElementById('card-income-trend').className='card-trend trend-up';
  document.getElementById('card-expense-trend').textContent='▼ All time spending';
  document.getElementById('card-expense-trend').className='card-trend trend-down';
  document.getElementById('sidebar-balance').textContent=fmt(balance);
  // this month
  const now=new Date();const mm=String(now.getMonth()+1).padStart(2,'0');const yy=now.getFullYear();
  const thisMonth=transactions.filter(t=>t.date.startsWith(yy+'-'+mm));
  document.getElementById('sb-income').textContent=fmt(thisMonth.filter(t=>t.type==='income').reduce((s,t)=>s+t.amount,0));
  document.getElementById('sb-expense').textContent=fmt(thisMonth.filter(t=>t.type==='expense').reduce((s,t)=>s+t.amount,0));
  document.getElementById('dash-date').textContent='Overview as of '+new Date().toLocaleDateString('en-IN',{day:'numeric',month:'long',year:'numeric'});
}

function getMonthlyData(){
  const map={};
  transactions.forEach(t=>{
    const[y,m]=t.date.split('-');const key=y+'-'+m;
    if(!map[key])map[key]={income:0,expense:0};
    map[key][t.type]+=t.amount;
  });
  const sorted=Object.keys(map).sort();
  const last6=sorted.slice(-6);
  return{
    labels:last6.map(k=>{const[y,m]=k.split('-');return MONTHS[+m-1]+" '"+y.slice(2)}),
    income:last6.map(k=>map[k].income),
    expense:last6.map(k=>map[k].expense),
    balance:last6.map(k=>map[k].income-map[k].expense),
  };
}
function getCatData(){
  const map={};
  transactions.filter(t=>t.type==='expense').forEach(t=>{
    map[t.cat]=(map[t.cat]||0)+t.amount;
  });
  const sorted=Object.entries(map).sort((a,b)=>b[1]-a[1]);
  return{labels:sorted.map(e=>e[0]),values:sorted.map(e=>e[1])};
}
function rebuildCharts(){
  const md=getMonthlyData();
  const cd=getCatData();
  const dark=document.documentElement.getAttribute('data-theme')==='dark';
  const gridColor=dark?'rgba(255,255,255,.06)':'rgba(0,0,0,.06)';
  const textColor=dark?'#9a9890':'#6b6960';

  if(lineChart)lineChart.destroy();
  lineChart=new Chart(document.getElementById('lineChart'),{
    type:'line',
    data:{labels:md.labels,datasets:[{
      label:'Balance',data:md.balance,borderColor:'#2d5be3',backgroundColor:'rgba(45,91,227,.08)',
      tension:.4,fill:true,pointRadius:4,pointBackgroundColor:'#2d5be3',borderWidth:2
    }]},
    options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{display:false}},
      scales:{x:{grid:{color:gridColor},ticks:{color:textColor,font:{size:11}}},
              y:{grid:{color:gridColor},ticks:{color:textColor,font:{size:11},callback:v=>'₹'+Math.round(v/1000)+'k'}}}}
  });

  if(pieChart)pieChart.destroy();
  const pieColors=cd.labels.map(l=>CAT_COLORS[l]||'#888780');
  pieChart=new Chart(document.getElementById('pieChart'),{
    type:'doughnut',
    data:{labels:cd.labels,datasets:[{data:cd.values,backgroundColor:pieColors,borderWidth:2,borderColor:dark?'#1c1c1a':'#fff'}]},
    options:{responsive:true,maintainAspectRatio:false,cutout:'65%',plugins:{legend:{display:false},tooltip:{callbacks:{label:c=>c.label+': '+fmt(c.raw)}}}}
  });
  // legend
  const total=cd.values.reduce((s,v)=>s+v,0);
  document.getElementById('pieLegend').innerHTML=cd.labels.slice(0,5).map((l,i)=>`
    <div class="legend-item">
      <div class="legend-name"><span class="legend-dot" style="background:${pieColors[i]}"></span>${l}</div>
      <span class="legend-val">${Math.round((cd.values[i]/total)*100)}%</span>
    </div>`).join('');

  if(barChart)barChart.destroy();
  barChart=new Chart(document.getElementById('barChart'),{
    type:'bar',
    data:{labels:md.labels,datasets:[
      {label:'Income',data:md.income,backgroundColor:'rgba(52,184,112,.75)',borderRadius:4},
      {label:'Expense',data:md.expense,backgroundColor:'rgba(224,92,92,.75)',borderRadius:4}
    ]},
    options:{responsive:true,maintainAspectRatio:false,
      plugins:{legend:{display:false}},
      scales:{x:{grid:{display:false},ticks:{color:textColor,font:{size:11}}},
              y:{grid:{color:gridColor},ticks:{color:textColor,font:{size:11},callback:v=>'₹'+Math.round(v/1000)+'k'}}}}
  });
}

function renderInsights(){
  const {income,expense}=calcSummary();
  const savings=income>0?Math.round(((income-expense)/income)*100):0;
  document.getElementById('ins-savings').textContent=savings+'%';
  document.getElementById('ins-savings-sub').textContent='₹'+Math.round(income-expense).toLocaleString('en-IN')+' saved of ₹'+Math.round(income).toLocaleString('en-IN')+' earned';
  document.getElementById('ins-savings-bar').style.width=Math.min(savings,100)+'%';

  const cd=getCatData();
  if(cd.labels.length){
    document.getElementById('ins-top-cat').textContent=cd.labels[0];
    const pct=Math.round((cd.values[0]/cd.values.reduce((s,v)=>s+v,0))*100);
    document.getElementById('ins-top-amt').textContent=fmt(cd.values[0])+' — '+pct+'% of expenses';
    document.getElementById('ins-top-bar').style.width=pct+'%';
  }

  const largest=transactions.filter(t=>t.type==='expense').sort((a,b)=>b.amount-a.amount)[0];
  if(largest){
    document.getElementById('ins-largest').textContent=fmt(largest.amount);
    document.getElementById('ins-largest-sub').textContent=largest.desc+' on '+largest.date;
  }

  const md=getMonthlyData();
  const avg=md.expense.length?Math.round(md.expense.reduce((s,v)=>s+v,0)/md.expense.length):0;
  document.getElementById('ins-avg').textContent=fmt(avg);
  document.getElementById('ins-avg-sub').textContent='Based on last '+md.expense.length+' months';

  const maxExp=Math.max(...md.expense,1);
  document.getElementById('monthlyBars').innerHTML=md.labels.map((l,i)=>`
    <div class="monthly-row">
      <div style="font-size:12px;color:var(--text2);width:60px">${l}</div>
      <div class="month-bar-wrap"><div class="month-bar" style="width:${Math.round((md.expense[i]/maxExp)*100)}%"></div></div>
      <div style="font-size:12px;font-weight:500;font-family:'DM Mono',monospace;width:80px;text-align:right">₹${Math.round(md.expense[i]/1000)}k</div>
    </div>`).join('');

  const dark=document.documentElement.getAttribute('data-theme')==='dark';
  if(insightsPie)insightsPie.destroy();
  const pieColors=cd.labels.map(l=>CAT_COLORS[l]||'#888780');
  insightsPie=new Chart(document.getElementById('insightsPie'),{
    type:'pie',
    data:{labels:cd.labels,datasets:[{data:cd.values,backgroundColor:pieColors,borderWidth:2,borderColor:dark?'#1c1c1a':'#fff'}]},
    options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{position:'right',labels:{color:dark?'#9a9890':'#6b6960',font:{size:12},boxWidth:12,padding:12}},tooltip:{callbacks:{label:c=>c.label+': '+fmt(c.raw)}}}}
  });
}

function getFiltered(){
  const q=document.getElementById('searchInput').value.toLowerCase();
  const type=document.getElementById('typeFilter').value;
  const cat=document.getElementById('catFilter').value;
  return transactions.filter(t=>{
    const matchQ=!q||t.desc.toLowerCase().includes(q)||t.cat.toLowerCase().includes(q);
    const matchT=!type||t.type===type;
    const matchC=!cat||t.cat===cat;
    return matchQ&&matchT&&matchC;
  }).sort((a,b)=>{
    if(sortField==='date'){const d=a.date<b.date?-1:a.date>b.date?1:0;return sortDir==='asc'?d:-d}
    const d=a.amount-b.amount;return sortDir==='asc'?d:-d;
  });
}
function renderTxns(){
  const filtered=getFiltered();
  const total=filtered.length;
  const totalPages=Math.max(1,Math.ceil(total/PER_PAGE));
  if(currentPage>totalPages)currentPage=totalPages;
  const slice=filtered.slice((currentPage-1)*PER_PAGE,currentPage*PER_PAGE);

  const tbody=document.getElementById('txnBody');
  const isAdmin=role==='admin';
  document.getElementById('actions-th').style.display=isAdmin?'':'none';
  tbody.innerHTML=slice.map(t=>`
    <tr>
      <td style="color:var(--text2);font-size:12px;font-family:'DM Mono',monospace">${t.date}</td>
      <td style="font-weight:500;max-width:180px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${t.desc}</td>
      <td><span class="cat-badge">${t.cat}</span></td>
      <td class="${t.type==='income'?'amount-pos':'amount-neg'}">${t.type==='income'?'+':'-'}${fmt(t.amount)}</td>
      <td><span class="badge badge-${t.type}">${t.type==='income'?'Income':'Expense'}</span></td>
      ${isAdmin?`<td><div class="inline-actions"><button class="action-btn" onclick="editTxn(${t.id})">Edit</button><button class="action-btn del" onclick="deleteTxn(${t.id})">Delete</button></div></td>`:''}
    </tr>`).join('');

  document.getElementById('emptyState').style.display=slice.length?'none':'block';
  document.getElementById('pageInfo').textContent=total?`Showing ${(currentPage-1)*PER_PAGE+1}–${Math.min(currentPage*PER_PAGE,total)} of ${total}`:'No results';

  const pb=document.getElementById('pageBtns');
  pb.innerHTML='';
  const btn=(label,page,active,disabled)=>{
    const b=document.createElement('button');
    b.className='page-btn'+(active?' active':'');
    b.textContent=label;b.disabled=disabled;
    b.onclick=()=>{currentPage=page;renderTxns()};
    pb.appendChild(b);
  };
  btn('‹',currentPage-1,false,currentPage===1);
  for(let i=1;i<=totalPages;i++){if(i===1||i===totalPages||Math.abs(i-currentPage)<=1)btn(i,i,i===currentPage,false);else if(Math.abs(i-currentPage)===2){const s=document.createElement('span');s.textContent='…';s.style.cssText='padding:5px 4px;color:var(--text3);font-size:12px';pb.appendChild(s)}}
  btn('›',currentPage+1,false,currentPage===totalPages);
}
function filterTxns(){currentPage=1;renderTxns()}
function clearFilters(){document.getElementById('searchInput').value='';document.getElementById('typeFilter').value='';document.getElementById('catFilter').value='';filterTxns()}
function sortBy(field){
  if(sortField===field){sortDir=sortDir==='asc'?'desc':'asc'}else{sortField=field;sortDir='desc'}
  ['date','amount'].forEach(f=>{document.getElementById('sort-'+f).className='sort-icon'+(sortField===f?' sort-active':'')});
  renderTxns();
}
function populateCatFilter(){
  const cats=[...new Set(transactions.map(t=>t.cat))].sort();
  const sel=document.getElementById('catFilter');
  sel.innerHTML='<option value="">All Categories</option>'+cats.map(c=>`<option>${c}</option>`).join('');
}

function openModal(id=null){
  editId=id;
  document.getElementById('modalTitle').textContent=id?'Edit Transaction':'Add Transaction';
  document.getElementById('f-date').value=new Date().toISOString().split('T')[0];
  if(id){
    const t=transactions.find(x=>x.id===id);
    document.getElementById('f-desc').value=t.desc;
    document.getElementById('f-amount').value=t.amount;
    document.getElementById('f-type').value=t.type;
    document.getElementById('f-cat').value=t.cat;
    document.getElementById('f-date').value=t.date;
  }else{
    document.getElementById('f-desc').value='';
    document.getElementById('f-amount').value='';
    document.getElementById('f-type').value='expense';
    document.getElementById('f-cat').value='Food';
  }
  document.getElementById('modalOverlay').classList.add('open');
}
function closeModal(){document.getElementById('modalOverlay').classList.remove('open');editId=null}
function saveTransaction(){
  const desc=document.getElementById('f-desc').value.trim();
  const amount=parseFloat(document.getElementById('f-amount').value);
  const type=document.getElementById('f-type').value;
  const cat=document.getElementById('f-cat').value;
  const date=document.getElementById('f-date').value;
  if(!desc||!amount||!date){showToast('Please fill all fields');return}
  if(editId){
    const idx=transactions.findIndex(t=>t.id===editId);
    transactions[idx]={id:editId,desc,amount,type,cat,date};
    showToast('Transaction updated');
  }else{
    transactions.unshift({id:nextId(),desc,amount,type,cat,date});
    showToast('Transaction added');
  }
  save();closeModal();populateCatFilter();updateCards();rebuildCharts();renderTxns();
}
function editTxn(id){openModal(id)}
function deleteTxn(id){
  if(!confirm('Delete this transaction?'))return;
  transactions=transactions.filter(t=>t.id!==id);
  save();populateCatFilter();updateCards();rebuildCharts();renderTxns();showToast('Deleted');
}

updateCards();
rebuildCharts();
populateCatFilter();
renderTxns();
