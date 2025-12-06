// Basic interactions: nav toggle, smooth scroll, CV download, contact form handler
(function(){
  const navToggle = document.getElementById('nav-toggle');
  const nav = document.getElementById('nav');
  navToggle && navToggle.addEventListener('click', ()=>{
    if(nav.style.display === 'flex') nav.style.display = '';
    else nav.style.display = 'flex';
    nav.style.flexDirection = 'column';
    nav.style.gap = '10px';
  });

  // Smooth scroll for internal links
  document.querySelectorAll('a[href^="#"]').forEach(a=>{
    a.addEventListener('click', function(e){
      const href = this.getAttribute('href');
      if(href.length>1){
        e.preventDefault();
        const el = document.querySelector(href);
        if(el) el.scrollIntoView({behavior:'smooth',block:'start'});
      }
    });
  });

  // Download a small CV text file generated on the fly
  const downloadBtn = document.getElementById('download-cv');
  if(downloadBtn){
    downloadBtn.addEventListener('click', function(e){
      e.preventDefault();
      const cvText = `Rediet Mulualem\nData Science Student\n\nSkills:\n- Python (Pandas, NumPy, scikit-learn)\n- Machine Learning\n- Data Visualization (Matplotlib, Seaborn, Plotly)\n\nContact: your.email@example.com\n`;
      const blob = new Blob([cvText], {type:'text/plain'});
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'Rediet_Mulualem_CV.txt';
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
    });
  }

  // Simple contact form handler (non-networked)
  const form = document.getElementById('contact-form');
  if(form){
    form.addEventListener('submit', function(e){
      e.preventDefault();
      const name = form.name.value || 'friend';
      alert(`Thanks, ${name}! I received your message (local demo).`);
      form.reset();
    });
  }
})();
