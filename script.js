async function checkMember() {
  const input = document.getElementById('searchInput').value.trim().toLowerCase();
  const resultDiv = document.getElementById('result');

  try {
    const response = await fetch('list.json');
    const data = await response.json();

    const member = data.find(item => item.id.toLowerCase() === input);

    if (member) {
      const statusClass = member.status === 'Verified' ? 'verified-icon' : 'not-verified-icon';
      const statusSymbol = member.status === 'Verified' ? '✔' : '❌';

      resultDiv.innerHTML = `
        <p><strong>ID:</strong> ${member.id}</p>
        <p><strong>Status:</strong> <span class="${statusClass}">${statusSymbol} ${member.status}</p>
        <p><strong>Name:</strong> ${member.name}</p>
        <p><strong>Store Name:</strong> ${member.store_name}</p>
        <p><strong>Phone Number:</strong> <span class="${statusClass}">${member.phone} ${statusSymbol}</span></p>
      `;
      resultDiv.classList.remove('not-verified');
      resultDiv.classList.add('verified');
    } else {
      resultDiv.innerHTML = `<p>ID tidak dijumpai dalam senarai Verified Member.</p>`;
      resultDiv.classList.remove('verified');
      resultDiv.classList.add('not-verified');
    }
  } catch (error) {
    resultDiv.innerHTML = `<p>Ralat memuatkan data.</p>`;
    resultDiv.classList.add('not-verified');
  }
}