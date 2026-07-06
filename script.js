function downloadApk() {
  const link = document.createElement('a');
  link.href = 'yaran3.apk';
  link.download = 'yaran3.apk';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

document.getElementById('downloadBtn').addEventListener('click', downloadApk);
document.getElementById('downloadBtn2').addEventListener('click', downloadApk);
