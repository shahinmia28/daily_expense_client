export default function BDDateTime() {
  const bdTime = new Date().toLocaleString('en-US', {
    timeZone: 'Asia/Dhaka',
  });
  const d = new Date(bdTime);

  // yyyy-MM-ddTHH:mm ফরম্যাটে কনভার্ট
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  const hour = String(d.getHours()).padStart(2, '0');
  const minute = String(d.getMinutes()).padStart(2, '0');

  return `${year}-${month}-${day}T${hour}:${minute}`;
}
