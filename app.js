// Lista de tareas
const form = document.getElementById('form');
const input = document.getElementById('task');
const list = document.getElementById('tasks');
function render(){
  list.innerHTML='';
  const tasks = JSON.parse(localStorage.getItem('tasks')||'[]');
  tasks.forEach((t,i)=>{
    const li=document.createElement('li');
    li.innerHTML='<div class="kv"><input type="checkbox" '+(t.done? 'checked':'')+' onchange="toggle('+i+')"><div><strong>'+t.text+'</strong><div class="small">'+(t.date||'')+'</div></div></div><div><button class="btn" onclick="del('+i+')">Eliminar</button></div>';
    list.appendChild(li);
  });
}
form.onsubmit = (e)=>{ 
  e.preventDefault(); const tasks=JSON.parse(localStorage.getItem('tasks')||'[]');
   tasks.unshift({text:input.value,done:false,date:new Date().toLocaleString()}); 
   localStorage.setItem('tasks',JSON.stringify(tasks)); input.value=''; render(); 
  }
function toggle(i){ 
  const tasks=JSON.parse(localStorage.getItem('tasks')||'[]'); 
  tasks[i].done=!tasks[i].done; 
  localStorage.setItem('tasks',JSON.stringify(tasks)); 
  render(); 
}
function del(i){ 
  const tasks=JSON.parse(localStorage.getItem('tasks')||'[]'); 
  tasks.splice(i,1); localStorage.setItem('tasks',JSON.stringify(tasks)); 
  render(); 
}
render();
