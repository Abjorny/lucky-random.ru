let owner_id
let post_id;  
let autorized = false;
let mid = 0;
let userName = '';
let code;
let type;
let wdate;
let code_id;
let save1 = '';
let save2 = [];
let progress;

const compareRandom = ( ) => Math.random() - 0.5;

const randomInteger = ( min, max ) => Math.round(min - 0.5 + Math.random() * (max - min + 1));

function generatePassword() {
    let arr = [1, 2, 3, 4, 5, 6, 7, 8, 9, 'a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j', 'k', 'l', 'm', 'n', 'p', 'q', 'r', 's', 't', 'u', 'v', 'w', 'x', 'y', 'z'];

    arr.sort(compareRandom);

    let password = '';
    let passLenght = 8;

    for (let i = 0; i < passLenght; i++) {
        password += arr[randomInteger(0, arr.length - 1)];
    }

    return password;
}

function extractGet(name) {
    var result = window.location.search.match(new RegExp(name + '=([^&=]+)'));
    return result ? result[1] : false;
  }

if(extractGet('code')) {
    let xhr = new XMLHttpRequest();
    xhr.open('GET', '/modules/vkrand/vk.php?code=' + extractGet('code'));
    xhr.send();

    xhr.onload = function() {
        if (xhr.status != 200) { // анализируем HTTP-статус ответа, если статус не 200, то произошла ошибка
          alert(`Ошибка ${xhr.status}: ${xhr.statusText}`); // Например, 404: Not Found
        } else { // если всё прошло гладко, выводим результат
          
            if(xhr.response == 'ok') { //если авторизация успешна
                document.location.href = 'https://lucky-random.ru/vkrand/';
            } else {
                alert('Неизвестная ошибка: ' + xhr.response);
            }

        }
      };

}
  
  document.addEventListener("DOMContentLoaded", () => { //дождались загрузки DOM


  
        progress = new CircularProgress({
            radius: 90,
            lineWidth: 8,
            strokeStyle: '#0d6efd',
            lineCap: 'square',
            lineJoin: 'round',
            shadowBlur: 0,
            shadowColor: 'gray',
            text: {
                font: 'bold 15px arial',
                shadowBlur: 0
              },
            initial: {
              lineWidth: 2,
              strokeStyle: '#055160'
            }
          });

          document.querySelector('#loadspinner2').appendChild(progress.el);
          //progress.update(20); //
         // loadspinner1.style.display = ''; //

          


    let xhr = new XMLHttpRequest();
    xhr.open('GET', '/modules/vkrand/vkuser.php');
    xhr.send();

    xhr.onload = function() {
        if (xhr.status != 200) { // анализируем HTTP-статус ответа, если статус не 200, то произошла ошибка
          alert(`Ошибка ${xhr.status}: ${xhr.statusText}`); // Например, 404: Not Found
        } else { // если всё прошло гладко, выводим результат
          
            if(xhr.response  != '') {
                userName = xhr.response; //получили имя и убедились, что пользователь авторизован
                authorized();
            } else {
                //alert('Ошибка авторизации');
            }

        }



        let xhr2 = new XMLHttpRequest();
        xhr2.open('GET', '/modules/vkrand/geturl.php');
        xhr2.send();

        xhr2.onload = function() {
            if (xhr2.status != 200) { // анализируем HTTP-статус ответа, если статус не 200, то произошла ошибка
            alert(`Ошибка ${xhr2.status}: ${xhr2.statusText}`); // Например, 404: Not Found
            } else { // если всё прошло гладко, выводим результат
            
                if(xhr2.response != '') { //если ввод успешен
                    vkplink.value = xhr2.response;
                    verifyField();
                }

            }
        };




      };


      vkplink.oninput = function() {
        verifyField();
      };

    
function verifyRights(group_id) {

    (async () => {
        let response = await fetch('/modules/vkrand/rights.php?group_id='+group_id);
        let is_admin = await response.text();
        //console.log('--' + is_admin + '--');
        if(is_admin == '1') {
            linksuccess();
        } else {
            linkerror('вы не являетесь руководителем группы');
        }
      })();

}


function verifyField() {
    if(vkplink.value !=''){
        if(vkplink.value.includes('wall-')) {
        [ owner_id, post_id] = vkplink.value.slice(vkplink.value.indexOf('wall-') + 5).split('_');
            if(!isNaN(owner_id) && !isNaN(post_id) && post_id != '') { //корректная ссылка

                if(autorized) {
                    verifyRights(owner_id);
                } else {
                    linksuccess();
                }

            } else {
                //ссылка содержит wall-, но отсутствуют цифры либо битая ссылка
                linkerror();
            }
        } else {
            //ссылка не содержит wall-, возможно не ввел до конца
            linkerror();
        }
    } else {
        let xhr = new XMLHttpRequest();
        xhr.open('GET', '/modules/vkrand/saveurl.php?url=');
        xhr.send();
    
        xhr.onload = function() {
            if (xhr.status != 200) { // анализируем HTTP-статус ответа, если статус не 200, то произошла ошибка
              alert(`Ошибка ${xhr.status}: ${xhr.statusText}`); // Например, 404: Not Found
            } else { // если всё прошло гладко, выводим результат
              
                if(xhr.response == 'ok') { //если ввод успешен
                    
                }
    
            }
          };
          linkerror();
    }
}      


function logout() {
    if(confirm("Выйти?")) {

        let xhr = new XMLHttpRequest();
        xhr.open('GET', '/modules/vkrand/exit.php');
        xhr.send();

        xhr.onload = function() {
            if (xhr.status != 200) { // анализируем HTTP-статус ответа, если статус не 200, то произошла ошибка
              alert(`Ошибка ${xhr.status}: ${xhr.statusText}`); // Например, 404: Not Found
            } else { // если всё прошло гладко, выводим результат
              
                if(xhr.response == 'ok') { //если выход успешен
                    document.location.href = 'https://lucky-random.ru/vkrand/';
                }
    
            }
          };


        //window.location.reload(true);
    }
}
function authorized() {
    autorized = true;
    avtorize.style.display = 'none';
    logoutlink.textContent = userName;
    avtorized.style.display = '';
}

function linkerror(text = 'некорректная ссылка, пожалуйста исправьте') {
    avtorize.style.display = 'none';
    errorvlink.style.display = '';
    errorvlink.innerHTML = text;
    vkplink.classList.add('vlink-error');
    postdata.style.display = 'none';
    getwinner.style.display = 'none';
}

function linksuccess() {
    if(!autorized)avtorize.style.display = '';
    errorvlink.style.display = 'none';
    vkplink.classList.remove('vlink-error');
    let xhr = new XMLHttpRequest();
    xhr.open('GET', '/modules/vkrand/saveurl.php?url='+vkplink.value);
    xhr.send();

    xhr.onload = function() {
        if (xhr.status != 200) { // анализируем HTTP-статус ответа, если статус не 200, то произошла ошибка
          alert(`Ошибка ${xhr.status}: ${xhr.statusText}`); // Например, 404: Not Found
        } else { // если всё прошло гладко, выводим результат
          
            if(xhr.response == 'ok') { //если ввод успешен
                
            }

        }
      };

    if(autorized)checkPost(); 
}

async function checkPost() { //console.log(owner_id, post_id, autorized);
    pname.textContent = '';
    if(owner_id > 0 && post_id > 0 && autorized) {

        await new Promise((resolve7, reject7) => setTimeout(resolve7, 200));
        let response6 = await fetch('/modules/vkrand/getpostdata.php?owner_id='+owner_id+'&post_id='+post_id);
        let json6 = await response6.json();
        await new Promise((resolve6, reject6) => setTimeout(resolve6, 200));
        //console.log(json6);
        if(json6.response.length == 0)linkerror();
        vklikes.textContent = json6.response[0].likes.count;
        vkcomms.textContent = json6.response[0].comments.count;
        vkreps.textContent = json6.response[0].reposts.count;


        let response7 = await fetch('/modules/vkrand/getgroupdata.php?owner_id='+owner_id);
        let json7 = await response7.json();
        await new Promise((resolve7, reject7) => setTimeout(resolve7, 200));
        console.log(json7);

        pname.textContent = json7.response[0].name;

        postdata.style.display = '';
        setTimeout(() => { 
            if((document.querySelector('#onlike').classList.contains('btn-info') && vklikes.textContent > 0) || (document.querySelector('#oncomm').classList.contains('btn-info') && vkcomms.textContent > 0) || (document.querySelector('#onrep').classList.contains('btn-info') && vkreps.textContent > 0)){getwinner.style.display = '';}
            else{getwinner.style.display = 'none'; console.log(vklikes.textContent, vkcomms.textContent);}
        }, 300);
/*
        let xhr = new XMLHttpRequest();
        xhr.open('GET', '../winvk/getlikes.php?owner_id='+owner_id + '&post_id=' + post_id);
        xhr.send();

        xhr.onload = function() {
            if (xhr.status != 200) { // анализируем HTTP-статус ответа, если статус не 200, то произошла ошибка
              alert(`Ошибка ${xhr.status}: ${xhr.statusText}`); // Например, 404: Not Found
            } else { // если всё прошло гладко, выводим результат
              
                if(!isNaN(xhr.response)) { //если выход успешен
                    vklikes.textContent = xhr.response;
                }
    
            }
          };


          let xhr2 = new XMLHttpRequest();
          xhr2.open('GET', '../winvk/getcomments.php?owner_id='+owner_id + '&post_id=' + post_id);
          xhr2.send();
  
          xhr2.onload = function() {
              if (xhr2.status != 200) { // анализируем HTTP-статус ответа, если статус не 200, то произошла ошибка
                alert(`Ошибка ${xhr2.status}: ${xhr2.statusText}`); // Например, 404: Not Found
              } else { // если всё прошло гладко, выводим результат
                
                  if(!isNaN(xhr2.response) && xhr2.response!='') { //если выход успешен
                    vkcomms.textContent = xhr2.response;

                    let xhr3 = new XMLHttpRequest();
                    xhr3.open('GET', '../winvk/getreposts.php?owner_id='+owner_id + '&post_id=' + post_id);
                    xhr3.send();
                
                    xhr3.onload = function() {
                        if (xhr3.status != 200) { // анализируем HTTP-статус ответа, если статус не 200, то произошла ошибка
                          alert(`Ошибка ${xhr3.status}: ${xhr3.statusText}`); // Например, 404: Not Found
                        } else { // если всё прошло гладко, выводим результат
                          
                            if(!isNaN(xhr3.response) && xhr3.response!='') { //если ввод успешен
                                postdata.style.display = '';
                                vkreps.textContent = xhr3.response;
                                setTimeout(() => { 
                                    if((document.querySelector('#onlike').classList.contains('btn-info') && vklikes.textContent > 0) || (document.querySelector('#oncomm').classList.contains('btn-info') && vkcomms.textContent > 0) || (document.querySelector('#onrep').classList.contains('btn-info') && vkreps.textContent > 0)){getwinner.style.display = '';}
                                    else{getwinner.style.display = 'none'; console.log(vklikes.textContent, vkcomms.textContent);}
                                }, 300);
                            }
                
                        }
                      };
                

                  } else {
                    linkerror();
                  }
      
              }
            };

*/
    }
}

function changeType(button) {
  type = button;
  let elements = document.querySelectorAll('.per');

  for (let elem of elements) {
    elem.classList.remove('btn-info');
    elem.classList.add('btn-secondary');
  }

    document.querySelector('#'+button).classList.remove('btn-secondary');
    document.querySelector('#'+button).classList.add('btn-info');


    getwinner.style.display = 'none';
    if(button == 'onlike' && vklikes.textContent > 0)getwinner.style.display = '';
    if(button == 'oncomm' && vkcomms.textContent > 0)getwinner.style.display = '';
    if(button == 'onrep' && vkreps.textContent > 0)getwinner.style.display = '';

    if(button == 'onlike') { provrepost1.style.display = ''; provlike1.style.display = 'none'; }
    if(button == 'oncomm'){ provrepost1.style.display = ''; provlike1.style.display = ''; }
    if(button == 'onrep'){ provrepost1.style.display = 'none'; provlike1.style.display = ''; }

}

function getWinner() {
        if(isNaN(numwin.value) || numwin.value.includes('.'))numwin.value = 1;
        console.log(numwin.value, vklikes.textContent, vkcomms.textContent);
        if(numwin.value > 1000){alert('Слишком много победителей, укажите меньше!'); return;} else {
        if(document.querySelector('#onlike').classList.contains('btn-info')) {
            if(numwin.value <= +vklikes.textContent) {getWinners(vklikes.textContent, 'getlikedata');}else{alert('Не хватает лайков, укажите меньше!');}
        }
        if(document.querySelector('#oncomm').classList.contains('btn-info')) {
            if(numwin.value <= +vkcomms.textContent) {getWinners(vkcomms.textContent, 'getcommdata');}else{alert('Не хватает комментариев, укажите меньше!');}
        }
        if(document.querySelector('#onrep').classList.contains('btn-info')) {
            if(numwin.value <= +vkreps.textContent) {getWinners(vkreps.textContent, 'getrepostdata');}else{alert('Не хватает репостов, укажите меньше!');}
        }
    }
}


async function getWinners(count_users, scriptadress) {
    let winners = [];
    let winners_id = [];
    //let users_data = [];
    let all_accs = [];
    let rand;
    let id;
    let idsss;

    let countA = 0;
    let currA = 0;

    backforload.style.display = '';
    loadspinner1.style.display = '';
    progress.update(0);

    for (let i = 0; i < count_users; i++) {
        all_accs.push(i);
      }

      countA = all_accs.length;

      do {

        idsss = '';  
        currA++;

        console.log('length='+all_accs.length);
        if(all_accs.length == 0 && winners.length < +numwin.value){
            console.log(all_accs, winners, numwin);
            alert('Ошибка! Не хватило пользователей для отбора!');
            backforload.style.display = 'none';
            loadspinner1.style.display = 'none';
            progress.update(0);
            document.location.href = 'https://lucky-random.ru/vkrand/';
            break;}

            progress.update(Math.round(Math.max(winners.length/numwin.value*100, currA/countA*100)));


            rand = getRandomInt(0, all_accs.length);
            console.log('Случайное число='+rand);
            rand = all_accs.splice(rand, 1)[0];
            console.log('Элемент массива='+rand);

            let response = await fetch('/modules/vkrand/'+scriptadress+'.php?owner_id='+owner_id + '&post_id=' + post_id + '&offset='+rand);
            let json = await response.json();
            await new Promise((resolve, reject) => setTimeout(resolve, 400));

            if(scriptadress == 'getlikedata') {
                id = json.response.items[0];
                type = 0;
                }
                if(scriptadress == 'getcommdata') {
                    if(json.response.items.length == 0){continue;}
                    id = json.response.items[0].from_id;
                    type = 1;
                }

                if(scriptadress == 'getrepostdata') {
                    //alert(json.response.profiles.length);
                    if(json.response.count>0 && json.response.items.length == 0) {id = '--';} else {id = json.response.items[0];}
                    //{alert('Ошибка доступа к репостам! Вы должны быть владельцем записи/паблика для доступа!'); document.location.href = 'https://lucky-random.ru/vkrand/';}
                    //id = json.response.items[0].to_id; поменяли строчку 19 11 2021
                    
                    console.log('my id='+id);
                    type = 2;
                }

                idsss = String(id);

                if(winners_id.find(item => item == id)){continue;}  

                if(!idsss.includes('-') && ((provrepost1.style.display == '' && provrepost.checked) || (provlike1.style.display == '' && provlike.checked))) {

                    let response8 = await fetch('/modules/vkrand/isLiked.php?user_id='+id + '&owner_id='+owner_id + '&post_id=' + post_id);
                    let json8 = await response8.json();
                    await new Promise((resolve8, reject8) => setTimeout(resolve8, 400));
                    console.log('LIKE OR REPOST?');
                    console.log(json8);

                    if(provrepost1.style.display == '' && provrepost.checked) {
                        if(json8?.response?.copied == 0)continue;
                    }

                    if(provlike1.style.display == '' && provlike.checked) {
                        if(json8?.response?.liked == 0)continue;
                    }
                    
                }

            if(podpiska.checked && !idsss.includes('-')) {
            let response2 = await fetch('/modules/vkrand/getsubscriptions.php?user_id='+id + '&owner_id='+owner_id);
            let json2 = await response2.json();
            await new Promise((resolve2, reject2) => setTimeout(resolve2, 400));
                console.log('Ответ на подписку = ' + json2.response);
            if (json2.response == '1') {
            console.log(id);
           // console.log(json2.response.groups.items);
           // if(json2.response.groups.items.find(item => item == owner_id)) {

                if(!idsss.includes('-')) {
                console.log('Подписан на группу');
                winners_id.push(id);
                winners.push(rand);
                console.log(winners);
                }
/*
            } else {
                console.log('НЕ подписан на группу');
            }*/

            } else {
                console.log('НЕ подписан на группу '+id);
            }
        } else {
if(!idsss.includes('-')) {
            console.log('id='+id);
            winners_id.push(id);
            console.log('winners_id='+winners_id);
            winners.push(rand);
            console.log('winners='+winners);
            console.log('winners.length='+winners.length);
}

        }



      } while(winners.length < numwin.value);

      if(winners.length > 0) {
        progress.update(100);
        if(winners_id.length>1){ids = winners_id.join(',')}else{ids = winners_id[0];}
        let response3 = await fetch('/modules/vkrand/usersget.php?user_ids='+ids);
        let json3 = await response3.json();
        await new Promise((resolve3, reject3) => setTimeout(resolve3, 400));
        
        console.log(json3.response);

        wincenter.style.display = '';
        document.getElementById('vkplink').disabled = true;
        document.getElementById('onlike').disabled = true;
        document.getElementById('oncomm').disabled = true;
        document.getElementById('onrep').disabled = true;
        getwinner.style.display = 'none';
        reloadbutton.style.display = '';

        text = '';

        let response6 = await fetch('/modules/vkrand/getpostdata.php?owner_id='+owner_id+'&post_id='+post_id);
        let json6 = await response6.json();
        await new Promise((resolve6, reject6) => setTimeout(resolve6, 400));
        console.log(json6);
        text = json6.response[0].text;

        let response7 = await fetch('/modules/vkrand/getgroupdata.php?owner_id='+owner_id);
        let json7 = await response7.json();
        await new Promise((resolve7, reject7) => setTimeout(resolve7, 400));


        let plink='';
        if(json7.response[0].type=='group')plink='club'+owner_id;
        if(json7.response[0].type=='page')plink='public'+owner_id;
        if(json7.response[0].type=='event')plink='event'+owner_id;

        //code = generatePassword();
        /*
        let response4 = await fetch('/modules/vkrand/saveresult.php?owner_id='+owner_id+'&post_id='+post_id+'&text='+encodeURIComponent(text)+'&type='+type+'&photo_200='+encodeURIComponent(json7.response[0].photo_200)+'&comments='+json6.response[0].comments.count+'&likes='+json6.response[0].likes.count+'&reposts='+json6.response[0].reposts.count+'&link='+plink);
        let json0 = await response4.json();
        console.log(json0);
     

        code = json0.code;
        code_id = json0.id;
        wdate = json0.wdate;
        */

        save1 = '/modules/vkrand/saveresult.php?owner_id='+owner_id+'&post_id='+post_id+'&text='+text+'&type='+type+'&photo_200='+encodeURIComponent(json7.response[0].photo_200)+'&comments='+json6.response[0].comments.count+'&likes='+json6.response[0].likes.count+'&reposts='+json6.response[0].reposts.count+'&link='+plink;

        document.querySelector('.win-page').style.display = 'none';


        //console.log(json7);

        let public_data = document.createElement('div');
        public_data.classList.add('winners');
        public_data.innerHTML = `            <a class="img-flow" href="https://vk.com/${plink}" target="_blank">
        <img src="${json7.response[0].photo_200}">
        </a>
        <div class="public_text">${text}</div>
  
        <div style="margin-bottom:20px;">
        <span class="post-data-block">
        <img src="https://lucky-random.ru/modules/vkrand/images/heart.png" class="win-page-form____heart"><span>${vklikes.textContent}</span>
    </span>
    &nbsp;&nbsp;
    <span class="post-data-block">
        <img src="https://lucky-random.ru/modules/vkrand/images/comm.png" class="win-page-form____comm"><span>${vkcomms.textContent}</span>
    </span>
    &nbsp;&nbsp;
    <span class="post-data-block">
        <img src="https://lucky-random.ru/modules/vkrand/images/rep.png" class="win-page-form____rep"><span>${vkreps.textContent}</span>
    </span>
    &nbsp;&nbsp;
    <small><a target="_blank" href="https://vk.com/wall-${owner_id}_${post_id}">Подробнее</a></small>

    </div>
        `;
        pagepublic.append(public_data);


        let index = 1;
        for(let item of json3.response) {
            console.log('index='+index);
            /*
            let response5 = await fetch('/modules/vkrand/saveresult.php?code_id='+code_id+'&user_id='+item.id+'&place='+index+'&type='+type+'&photo_200='+encodeURIComponent(item.photo_200)+'&name='+item.first_name+' '+item.last_name);
            let json5 = await response5.text();
            console.log(json5);
*/

save2.push('/modules/vkrand/saveresult.php?user_id='+item.id+'&place='+index+'&type='+type+'&photo_200='+encodeURIComponent(item.photo_200)+'&name='+item.first_name+' '+item.last_name);

            let new_winner = document.createElement('div');
            new_winner.classList.add('winners');
            new_winner.innerHTML = `            <a class="img-flow" href="https://vk.com/id${item.id}" target="_blank">
            <img src="${item.photo_200}">
            </a>

            <a class="win-page-name" href="https://vk.com/id${item.id}" target="_blank">${item.first_name} ${item.last_name}</a>
            <a class="win-page-name">${index}</a>`;
            pageres.append(new_winner);

            index++;

        }
        try { pagetop.style.display = 'none'; } catch(err) { }
        try { toptitle.style.display = 'none'; } catch(err) { }
        try { nazad.style.display = ''; } catch(err) { }
        try { wintime.textContent = 'Время генерации: ' + new Date().toLocaleString().split(',').join(''); } catch(err) { }
        try { savebutton.style.display = ''; } catch(err) { }
       // try { pagesave.style.display = ''; } catch(err) { }
       // try { winsave.style.display = ''; } catch(err) { }
/*
        document.querySelectorAll('.ya-share2__link')[0].href="https://vk.com/share.php?url=https%3A%2F%2Flucky-random.ru%2Fvkrand%2F"+code+"%2F&title=lucky-random.ru%20-%20%D0%BE%D0%BF%D1%80%D0%B5%D0%B4%D0%B5%D0%BB%D0%B8%D1%82%D1%8C%20%D0%BF%D0%BE%D0%B1%D0%B5%D0%B4%D0%B8%D1%82%D0%B5%D0%BB%D1%8F%20%D0%B2%D0%BA%D0%BE%D0%BD%D1%82%D0%B0%D0%BA%D1%82%D0%B5%20%D0%BF%D0%BE%20%D1%80%D0%B5%D0%BF%D0%BE%D1%81%D1%82%D0%B0%D0%BC%20%D0%B8%D0%BB%D0%B8%20%D0%BB%D0%B0%D0%B9%D0%BA%D0%B0%D0%BC&utm_source=share2";
        document.querySelectorAll('.ya-share2__link')[1].href="https://www.facebook.com/sharer.php?src=sp&u=https%3A%2F%2Flucky-random.ru%2Fvkrand%2F"+code+"%2F&title=lucky-random.ru%20-%20%D0%BE%D0%BF%D1%80%D0%B5%D0%B4%D0%B5%D0%BB%D0%B8%D1%82%D1%8C%20%D0%BF%D0%BE%D0%B1%D0%B5%D0%B4%D0%B8%D1%82%D0%B5%D0%BB%D1%8F%20%D0%B2%D0%BA%D0%BE%D0%BD%D1%82%D0%B0%D0%BA%D1%82%D0%B5%20%D0%BF%D0%BE%20%D1%80%D0%B5%D0%BF%D0%BE%D1%81%D1%82%D0%B0%D0%BC%20%D0%B8%D0%BB%D0%B8%20%D0%BB%D0%B0%D0%B9%D0%BA%D0%B0%D0%BC&utm_source=share2";
        document.querySelectorAll('.ya-share2__link')[2].href="https://connect.ok.ru/offer?url=https%3A%2F%2Flucky-random.ru%2Fvkrand%2F"+code+"%2F&title=lucky-random.ru%20-%20%D0%BE%D0%BF%D1%80%D0%B5%D0%B4%D0%B5%D0%BB%D0%B8%D1%82%D1%8C%20%D0%BF%D0%BE%D0%B1%D0%B5%D0%B4%D0%B8%D1%82%D0%B5%D0%BB%D1%8F%20%D0%B2%D0%BA%D0%BE%D0%BD%D1%82%D0%B0%D0%BA%D1%82%D0%B5%20%D0%BF%D0%BE%20%D1%80%D0%B5%D0%BF%D0%BE%D1%81%D1%82%D0%B0%D0%BC%20%D0%B8%D0%BB%D0%B8%20%D0%BB%D0%B0%D0%B9%D0%BA%D0%B0%D0%BC&utm_source=share2";
        document.querySelectorAll('.ya-share2__link')[3].href="https://twitter.com/intent/tweet?text=lucky-random.ru%20-%20%D0%BE%D0%BF%D1%80%D0%B5%D0%B4%D0%B5%D0%BB%D0%B8%D1%82%D1%8C%20%D0%BF%D0%BE%D0%B1%D0%B5%D0%B4%D0%B8%D1%82%D0%B5%D0%BB%D1%8F%20%D0%B2%D0%BA%D0%BE%D0%BD%D1%82%D0%B0%D0%BA%D1%82%D0%B5%20%D0%BF%D0%BE%20%D1%80%D0%B5%D0%BF%D0%BE%D1%81%D1%82%D0%B0%D0%BC%20%D0%B8%D0%BB%D0%B8%20%D0%BB%D0%B0%D0%B9%D0%BA%D0%B0%D0%BC&url=https%3A%2F%2Flucky-random.ru%2Fvkrand%2F"+code+"%2F&utm_source=share2";
        document.querySelectorAll('.ya-share2__link')[4].href="https://connect.mail.ru/share?url=https%3A%2F%2Flucky-random.ru%2Fvkrand%2F"+code+"%2F&title=lucky-random.ru%20-%20%D0%BE%D0%BF%D1%80%D0%B5%D0%B4%D0%B5%D0%BB%D0%B8%D1%82%D1%8C%20%D0%BF%D0%BE%D0%B1%D0%B5%D0%B4%D0%B8%D1%82%D0%B5%D0%BB%D1%8F%20%D0%B2%D0%BA%D0%BE%D0%BD%D1%82%D0%B0%D0%BA%D1%82%D0%B5%20%D0%BF%D0%BE%20%D1%80%D0%B5%D0%BF%D0%BE%D1%81%D1%82%D0%B0%D0%BC%20%D0%B8%D0%BB%D0%B8%20%D0%BB%D0%B0%D0%B9%D0%BA%D0%B0%D0%BC&utm_source=share2";
        saveinput.value = "https://lucky-random.ru/vkrand/"+code+"/";
        saveinput.style.marginBottom = '20px';*/
    }

      setTimeout(() => {
        backforload.style.display = 'none';
        loadspinner1.style.display = 'none';
        progress.update(0);
        //history.pushState(null, null, 'https://lucky-random.ru/vkrand/results/');
        //history.pushState(null, null, 'https://lucky-random.ru/vkrand/'+code+'/');
      }, 850);
}


function getRandomInt(min, max) {
    min = Math.ceil(min);
    max = Math.floor(max);
    return Math.floor(Math.random() * (max - min)) + min;
  }


async function saveme() {
    if(confirm("Сохранить?")) {

        let response4 = await fetch(save1);
        let json0 = await response4.json();
        console.log(json0);
     

        code = json0.code;
        code_id = json0.id;
        wdate = json0.wdate;


            for (index3 = 0; index3 < save2.length; ++index3) {
                let response5 = await fetch(save2[index3] + '&code_id=' + code_id);
                let json5 = await response5.text();
               // console.log(json5);
            }

        try { pagesave.style.display = ''; } catch(err) { }
        try { winsave.style.display = ''; } catch(err) { }
        try { wintime.textContent = 'Время генерации: ' +wdate; } catch(err) { }
        
        document.querySelectorAll('.ya-share2__link')[0].href="https://vk.com/share.php?url=https%3A%2F%2Flucky-random.ru%2Fvkrand%2F"+code+"%2F&title=lucky-random.ru%20-%20%D0%BE%D0%BF%D1%80%D0%B5%D0%B4%D0%B5%D0%BB%D0%B8%D1%82%D1%8C%20%D0%BF%D0%BE%D0%B1%D0%B5%D0%B4%D0%B8%D1%82%D0%B5%D0%BB%D1%8F%20%D0%B2%D0%BA%D0%BE%D0%BD%D1%82%D0%B0%D0%BA%D1%82%D0%B5%20%D0%BF%D0%BE%20%D1%80%D0%B5%D0%BF%D0%BE%D1%81%D1%82%D0%B0%D0%BC%20%D0%B8%D0%BB%D0%B8%20%D0%BB%D0%B0%D0%B9%D0%BA%D0%B0%D0%BC&utm_source=share2";
        document.querySelectorAll('.ya-share2__link')[1].href="https://www.facebook.com/sharer.php?src=sp&u=https%3A%2F%2Flucky-random.ru%2Fvkrand%2F"+code+"%2F&title=lucky-random.ru%20-%20%D0%BE%D0%BF%D1%80%D0%B5%D0%B4%D0%B5%D0%BB%D0%B8%D1%82%D1%8C%20%D0%BF%D0%BE%D0%B1%D0%B5%D0%B4%D0%B8%D1%82%D0%B5%D0%BB%D1%8F%20%D0%B2%D0%BA%D0%BE%D0%BD%D1%82%D0%B0%D0%BA%D1%82%D0%B5%20%D0%BF%D0%BE%20%D1%80%D0%B5%D0%BF%D0%BE%D1%81%D1%82%D0%B0%D0%BC%20%D0%B8%D0%BB%D0%B8%20%D0%BB%D0%B0%D0%B9%D0%BA%D0%B0%D0%BC&utm_source=share2";
        document.querySelectorAll('.ya-share2__link')[2].href="https://connect.ok.ru/offer?url=https%3A%2F%2Flucky-random.ru%2Fvkrand%2F"+code+"%2F&title=lucky-random.ru%20-%20%D0%BE%D0%BF%D1%80%D0%B5%D0%B4%D0%B5%D0%BB%D0%B8%D1%82%D1%8C%20%D0%BF%D0%BE%D0%B1%D0%B5%D0%B4%D0%B8%D1%82%D0%B5%D0%BB%D1%8F%20%D0%B2%D0%BA%D0%BE%D0%BD%D1%82%D0%B0%D0%BA%D1%82%D0%B5%20%D0%BF%D0%BE%20%D1%80%D0%B5%D0%BF%D0%BE%D1%81%D1%82%D0%B0%D0%BC%20%D0%B8%D0%BB%D0%B8%20%D0%BB%D0%B0%D0%B9%D0%BA%D0%B0%D0%BC&utm_source=share2";
        document.querySelectorAll('.ya-share2__link')[3].href="https://twitter.com/intent/tweet?text=lucky-random.ru%20-%20%D0%BE%D0%BF%D1%80%D0%B5%D0%B4%D0%B5%D0%BB%D0%B8%D1%82%D1%8C%20%D0%BF%D0%BE%D0%B1%D0%B5%D0%B4%D0%B8%D1%82%D0%B5%D0%BB%D1%8F%20%D0%B2%D0%BA%D0%BE%D0%BD%D1%82%D0%B0%D0%BA%D1%82%D0%B5%20%D0%BF%D0%BE%20%D1%80%D0%B5%D0%BF%D0%BE%D1%81%D1%82%D0%B0%D0%BC%20%D0%B8%D0%BB%D0%B8%20%D0%BB%D0%B0%D0%B9%D0%BA%D0%B0%D0%BC&url=https%3A%2F%2Flucky-random.ru%2Fvkrand%2F"+code+"%2F&utm_source=share2";
        document.querySelectorAll('.ya-share2__link')[4].href="https://connect.mail.ru/share?url=https%3A%2F%2Flucky-random.ru%2Fvkrand%2F"+code+"%2F&title=lucky-random.ru%20-%20%D0%BE%D0%BF%D1%80%D0%B5%D0%B4%D0%B5%D0%BB%D0%B8%D1%82%D1%8C%20%D0%BF%D0%BE%D0%B1%D0%B5%D0%B4%D0%B8%D1%82%D0%B5%D0%BB%D1%8F%20%D0%B2%D0%BA%D0%BE%D0%BD%D1%82%D0%B0%D0%BA%D1%82%D0%B5%20%D0%BF%D0%BE%20%D1%80%D0%B5%D0%BF%D0%BE%D1%81%D1%82%D0%B0%D0%BC%20%D0%B8%D0%BB%D0%B8%20%D0%BB%D0%B0%D0%B9%D0%BA%D0%B0%D0%BC&utm_source=share2";
        saveinput.value = "https://lucky-random.ru/vkrand/"+code+"/";
        saveinput.style.marginBottom = '20px';

        history.pushState(null, null, 'https://lucky-random.ru/vkrand/'+code+'/');
        try { savebutton.style.display = 'none'; } catch(err) { }

    }
}

document.querySelector('#logoutlink').addEventListener("click", logout);
document.querySelector('#saveme').addEventListener("click", saveme);
document.querySelector('#getwinner').addEventListener("click", getWinner);
document.querySelector('#reloadbutton').addEventListener("click", () => {document.location.href = 'https://lucky-random.ru/vkrand/';});
document.querySelector('#onlike').addEventListener("click", () => changeType('onlike'));
document.querySelector('#oncomm').addEventListener("click", () => changeType('oncomm'));
document.querySelector('#onrep').addEventListener("click", () => changeType('onrep'));






  });