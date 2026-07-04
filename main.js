let calcScrollvalue = () =>{
    let scrollProgress = document.getElementById("progress");
    let progressValue = document.getElementById("Progress-value");
    let pos = document.documentElement.scrollTop;
    let calcHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    let scrollValue = Math.round((pos * 100) / calcHeight);
    console.log(scrollValue);
    if(pos>100){
        scrollProgress.style.display = "grid";
    }
    else{
        scrollProgress.style.display = "none";
    }
    scrollProgress.addEventListener("click", () => {
        document.documentElement.scrollTop = 0;
    });
    scrollProgress.style.background = `conic-gradient(red ${scrollValue}%, white ${scrollValue}%)`;
};
  

window.onscroll = calcScrollvalue;
window.onload = calcScrollvalue;

const navigation = document.querySelector(".navbar");
const navigationHeight = navigation.offsetHeight;
document.documentElement.style.setProperty(
    "--scroll-padding",
    naviationHeight + "px"
)
