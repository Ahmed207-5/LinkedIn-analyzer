const analyzeBtn = document.getElementById('analyzeBtn');
const loading = document.getElementById('loading');
const results = document.getElementById('results');

analyzeBtn.addEventListener('click', async () => {

  const url = document.getElementById('linkedinUrl').value;

  if(!url.includes('linkedin.com')) {
    alert('ادخل لينك LinkedIn صحيح');
    return;
  }

  loading.classList.remove('hidden');
  results.classList.add('hidden');

  await new Promise(resolve => setTimeout(resolve, 2000));

  loading.classList.add('hidden');
  results.classList.remove('hidden');

  document.getElementById('mainScore').innerText = 87;

  setBar('photoBar', 92);
  setBar('headlineBar', 81);
  setBar('aboutBar', 78);
  setBar('coverBar', 65);

  document.getElementById('photoText').innerText =
    'الصورة احترافية وواضحة لكن يفضل خلفية أبسط.';

  document.getElementById('headlineText').innerText =
    'العنوان جيد لكن يحتاج Keywords أقوى.';

  document.getElementById('aboutText').innerText =
    'قسم About جيد لكن يحتاج أرقام وإنجازات فعلية.';

  document.getElementById('coverText').innerText =
    'الغلاف يحتاج Branding أقوى يعبر عن تخصصك.';

});

function setBar(id, value) {
  document.getElementById(id).style.width = value + '%';
}
