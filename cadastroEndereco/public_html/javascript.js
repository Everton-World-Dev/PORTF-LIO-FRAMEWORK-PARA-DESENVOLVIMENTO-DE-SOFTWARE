/* 
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/ClientSide/javascript.js to edit this template
 */

console.log("O JavaScript foi carregado com sucesso!");

document.getElementById('cep').addEventListener('blur', buscaCEP);

function buscaCEP() {
  const cep = document.getElementById('cep').value.replace(/\D/g, '');

  if (cep.length === 8) {
    const url = `https://viacep.com.br/ws/${cep}/json/`;

    fetch(url)
      .then(response => {
        if (!response.ok) {
          throw new Error('Erro na requisição');
        }
        return response.json();
      })
      .then(data => {
        if (data.erro) {
          alert('CEP não encontrado. Por favor, verifique o número digitado.');
          limparCampos();
        } else {
          document.getElementById('logradouro').value = data.logradouro;
          document.getElementById('bairro').value = data.bairro;
          document.getElementById('cidade').value = data.localidade;
          document.getElementById('estado').value = data.uf;
        }
      })
      .catch(error => {
        console.error('Erro ao buscar o CEP:', error);
        alert('Ocorreu um erro ao buscar o CEP. Tente novamente mais tarde.');
        limparCampos();
      });
  } else {
    alert('Por favor, digite um CEP válido com 8 dígitos.');
    limparCampos();
  }
}

function limparCampos() {
  document.getElementById('logradouro').value = '';
  document.getElementById('bairro').value = '';
  document.getElementById('cidade').value = '';
  document.getElementById('estado').value = '';
}