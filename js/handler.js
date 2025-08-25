
document.getElementById('button-update-title')
  .addEventListener('click', function () {
    // console.log('button-clicked ');
    const pageTitleElement = document.getElementById('page-title');
    console.log(pageTitleElement);
    pageTitleElement.innerText = 'page-title-brif';

  })

document.getElementById('btn-login')
  .addEventListener('click', function () {
    console.log('login button click');
    const userInfo = document.getElementById('user-info');
    userInfo.innerText = 'update your user id insert';
  })