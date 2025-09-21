let canvas = document.getElementById('canvas');
let ctx = canvas.getContext('2d');

const cellsize = 50;

class Cell{
    constructor(x,y,color){
        this.x = x * cellsize;
        this.y = y * cellsize;
        this.coordx = x
        this.coordy = y
        this.color = color;
        this.time = 0;
        this.timeup = false;

    }
    draw(){
        this.x = this.coordx * cellsize
        this.y = this.coordy * cellsize
        
        ctx.beginPath();
        ctx.roundRect(this.x + 1,this.y + 1,cellsize -2,cellsize - 2,cellsize / 10);
        ctx.fillStyle = this.color;
        ctx.fill();
        
        ctx.closePath();

        if (this.time > cellsize){
            this.timeup = true
        }
    }
}


addEventListener('keydown',keyDown)

function keyDown(key){
    
    if(key.code === 'ArrowUp' || key.code === 'KeyW' && direction != 'down'){
        if (head.x / cellsize === Math.floor(head.x / cellsize))
        direction = 'up'
    }
    if (key.code === 'ArrowDown' || key.code === 'KeyS' && direction != 'up'){
        if  (head.x / cellsize === Math.round(head.x / cellsize)){
          direction = 'down';  
        }
    }
    if ( key.code ==='ArrowLeft' || key.code === 'KeyA' && direction != 'right'){
        if  (head.y / cellsize === Math.round(head.y / cellsize)){
          direction = 'left';  
        }
    }
    if (key.code === 'ArrowRight' || key.code === 'KeyD' && direction != 'left'){
        if  (head.y / cellsize === Math.round(head.y / cellsize)){
          direction = 'right';  
        }
    }
    
}









let snakebody = [];


let head = new Cell(2,-1,'#f5a327');
let direction = 'down';
let bodysize = 5


let apple = new Cell(Math.floor(Math.random() * canvas.width / cellsize),Math.floor(Math.random() * canvas.height / cellsize),'red')




let speed = cellsize / 15
let countthing = 0


function manageBody(){
    for(let i=0;i<snakebody.length;i++){
        snakebody[i].draw();
        if (snakebody[i].timeup === true && snakebody.length >= bodysize){
            snakebody.splice(i,1);
        }
        if (snakebody[i].coordx == apple.coordx && snakebody[i].coordy == apple.coordy){
            apple.coordx = Math.floor(Math.random() * canvas.width / cellsize);
            apple.coordy = Math.floor(Math.random() * canvas.height / cellsize);
        }
       
        if (snakebody[i].coordx == head.coordx && snakebody[i].coordy == head.coordy && i != snakebody.length-1){
            resetGame();
        }
        
    }
}

function resetGame(){
    bodysize = 1
    apple.coordx = Math.floor(Math.random() * canvas.width / cellsize);
    apple.coordy = Math.floor(Math.random() * canvas.height / cellsize);
    snakebody = [];
    head.coordx = 1;
    head.coordy = 1;
    direction = 'down';

}





function main(){
    ctx.clearRect(0,0,canvas.width,canvas.height);
    if (head.coordx === apple.coordx && head.coordy === apple.coordy){
        apple.coordx = Math.floor(Math.random() * canvas.width / cellsize);
        apple.coordy = Math.floor(Math.random() * canvas.height / cellsize);
        bodysize +=1;
    }
    manageBody();
    apple.draw()
    head.draw();
    


    if (snakebody.length > bodysize){
        snakebody.splice(0,1)
    }


    countthing += speed;
    if (countthing > cellsize){
        countthing = 0 ;
        if (direction === 'right'){
            head.coordx +=1;
        }
        if (direction === 'left'){
            head.coordx -= 1;
        }
        if (direction === 'up'){
            head.coordy -= 1;
        }
        if (direction === 'down'){
            head.coordy += 1;
        }

        if (head.coordy > canvas.height / cellsize){
            head.coordy = 0
        }else if(head.coordy < 0){
            head.coordy = canvas.height / cellsize
        }
        if (head.coordx > canvas.width / cellsize){
            head.coordx = 0
        }else if(head.coordx < 0){
            head.coordx = canvas.width / cellsize
        }

        try{
        if (snakebody[snakebody.length-1].color == '#7CCF35'){
            snakebody.push(new Cell(head.coordx,head.coordy,'#2AA63E'));
        }else{
            snakebody.push(new Cell(head.coordx,head.coordy,'#7CCF35'));
        }
        }catch(errorthing){
            snakebody.push(new Cell(head.coordx,head.coordy,'#2AA63E'));
            
        }
        

        for(let i=0;i<snakebody.length;i++){
            snakebody[i].time += 1
        }
    }

}


let scoretext = document.getElementById('score')

setInterval(function(){
    scoretext.innerHTML = `Size: ${bodysize}`
},1000)
setInterval(main,15)