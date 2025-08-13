// download CV (static demo)
document.getElementById('download-cv').addEventListener('click', ()=>{
  const blob = new Blob([`Name: Rapheal Chinyama\nRole: Student / Developer\nProjects: WaveTunes, EventPOS`], {type:'text/plain'});
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');a.href=url;a.download='Rapheal-Chinyama-CV.txt';document.body.appendChild(a);a.click();a.remove();URL.revokeObjectURL(url);
});
