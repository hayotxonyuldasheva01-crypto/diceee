const div1=document.querySelector('.cant1')
const div2=document.querySelector('.cant2')
const div3=document.querySelector('.cant3')
const div4=document.querySelector('.cant4')
const div5=document.querySelector('.cant5')
const div6=document.querySelector('.cant6')

function btn1(){
    div3.style.display='block';
    div1.style.display='none';
    div2.style.display='none';
    div4.style.display='none';
    div5.style.display='none';
    div6.style.display='none';
}
function btn2(){
    div3.style.display='none';
    div1.style.display='none';
    div2.style.display='none';
    div4.style.display='block';
    div5.style.display='none';
    div6.style.display='none';
}
function btn3(){
    div1.style.display='block'
    div2.style.display='none'
    div3.style.display='none';
    div4.style.display='none';
    div5.style.display='none';
    div6.style.display='none';
}
function btn4(){
    div3.style.display='none';
    div1.style.display='none';
    div2.style.display='none';
    div4.style.display='none';
    div5.style.display='block';
    div6.style.display='none';
}
function btn5(){
    div3.style.display='none';
    div1.style.display='none';
    div2.style.display='none';
    div4.style.display='none';
    div5.style.display='none';
    div6.style.display='block';
}
function btn6(){
    div1.style.display='none'
    div2.style.display='block'
    div3.style.display='none';
    div4.style.display='none';
    div5.style.display='none';
    div6.style.display='none';
}

function Clearr(){
    div1.style.display='none'
    div2.style.display='none'
    div3.style.display='none';
    div4.style.display='none';
    div5.style.display='none';
    div6.style.display='none';
}
function Ran(){
    const random= Math.floor(Math.random()*7);
    console.log(random)

    if (random>=1 && random <= 6){
        switch(random){
            case 1:
                btn1();
                break;
            case 2:
                btn2();
                break;
            case 3 :
                btn3();
                break;
            case 4:
                btn4();
                break;
            case 5:
                btn5();
                break;
            case 6:
                btn6();
                break;
            case 7:
                Clearr();
                break;
        }
    }
       else{
        Ran()
    }
}