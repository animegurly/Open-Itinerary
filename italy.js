let index=1
showslides(index)
function current(n){
showslides(index=n)}

function showslides(n){
    let x ;
    let slide = document.getElementsByClassName("slide")
    let image = document.getElementsByClassName("image")
    if (slide.length<n){
        index=1
    }
    if(n<1){
        index=slide.length
    }
    for(x=0;x<slide.length;x++){
        slide[x].style.display = "none"
    }
    slide[index-1].style.display = "block"
}