const timeInputContainer = document.querySelector('.timeInputContainer');
const timeForm = document.querySelector('#streamtimeForm');
const countDownContainer = document.querySelector('.countdownContainer');
const countdownDisplay = document.querySelector('#countdown');
const streamTime = document.querySelector('#streamtime');
const resetButton = document.querySelector('#resetButton');
const bodyStyle = document.querySelector('body').style;
const animationIn = 'animate__bounceInUp';
const animationOut = 'animate__bounceOutUp';
let countDownDate;
let timer;

    //STREAMTIME
    timeForm.addEventListener('submit', event => {
        event.preventDefault();
        login();
    });

    function login(){
        animateAndRemoveAnimation(timeInputContainer, animationOut, () => {
            toggleView(countDownContainer, timeInputContainer, 'flex-end', 'flex-end', animationIn)    
            countDownDate = new Date(streamTime.value).getTime();
            startCountdown();
        });
    }

    //COUNTDOWN
    function startCountdown(){
        timer = setInterval(function(){
            countDown()
        }, 1000);
    }

    function countDown(){
        let now = new Date().getTime();
        let distance = countDownDate - now;
        let restTime = timeCalc(distance);
        displayRestTime(restTime);
        if (distance < 0) {
            clearInterval(timer);
            countdownDisplay.innerHTML = "Stream is starting!";
        }
    }

    function timeCalc(timeUntil){
        let days = Math.floor(timeUntil / (1000 * 60 * 60 * 24));
        let hours = Math.floor((timeUntil % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        let minutes = Math.floor((timeUntil % (1000 * 60 * 60)) / (1000 * 60));
        let seconds = Math.floor((timeUntil % (1000 * 60)) / 1000);
        return {days, hours, minutes, seconds};
    }

    function displayRestTime(restTime){
        countdownDisplay.innerHTML =
                    `${formatTime(restTime.days)}:${formatTime(restTime.hours)}:${formatTime(restTime.minutes)}:${formatTime(restTime.seconds)}`;
    }

    function formatTime(time){
        return String(time).padStart(2, '0');
    }

    //RESET
    resetButton.addEventListener('click', ()=>{
        toggleView(timeInputContainer, countDownContainer, 'center', 'center', animationIn);
        clearInterval(timer);
        countDownDate = null;
        streamTime.value = '';
        countdownDisplay.innerHTML = '';
    })
    
    //ANSICHTSWECHSEL
    function toggleView(showContainer, hideContainer, bodyJustify, bodyAlign, animationClass){
        if(animationClass){
            animateAndRemoveAnimation(showContainer, animationClass);
        }
        hideContainer.classList.add('hide');
        showContainer.classList.remove('hide');
        bodyStyle.justifyContent = bodyJustify;
        bodyStyle.alignItems = bodyAlign;
    }

    function animateAndRemoveAnimation(animatedContainer, animationClass, callback){
        animatedContainer.classList.add(animationClass);
        animatedContainer.addEventListener('animationend', () => {
            animatedContainer.classList.remove(animationClass);
            if(callback) callback();
        }, {once: true});
    }