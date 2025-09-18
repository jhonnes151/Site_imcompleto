
 document.querySelector('.popup__botao--fechar').addEventListener('click', function() {
    document.querySelector('.popup').style.display = 'none';
  });

  document.querySelector('button').addEventListener('click', function() {
    document.querySelector('.popup').style.display = 'flex';
  });