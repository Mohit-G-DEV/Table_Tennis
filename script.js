// 1. Select the canvas element
const cvs = document.getElementById("pong");
const ctx = cvs.getContext("2d");

// 2. Create the User Paddle Object (Left side)
const user = {
    x: 0,
    y: cvs.height/2 - 50, // Center vertically
    w: 10,
    h: 100,
    color: "WHITE",
    score: 0
}

// 3. Create the Computer Paddle Object (Right side)
const com = {
    x: cvs.width - 10,
    y: cvs.height/2 - 50,
    w: 10,
    h: 100,
    color: "WHITE",
    score: 0
}

// 4. Create the Ball Object
const ball = {
    x: cvs.width/2,
    y: cvs.height/2,
    r: 10,
    speed: 5,
    velocityX: 5,
    velocityY: 5,
    color: "WHITE"
}

// --- HELPER FUNCTIONS ---

// Function to draw a rectangle (used for paddles and net)
function drawRect(x, y, w, h, color){
    ctx.fillStyle = color;
    ctx.fillRect(x, y, w, h);
}

// Function to draw a circle (used for the ball)
function drawCircle(x, y, r, color){
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI*2, false); // Math.PI*2 = 360 degrees
    ctx.closePath();
    ctx.fill();
}

// Function to draw the "Net" in the middle
function drawNet(){
    for(let i = 0; i <= cvs.height; i+=15){
        drawRect(cvs.width/2 - 1, i, 2, 10, "WHITE");
    }
}

// Function to draw Text (Score)
function drawText(text, x, y, color){
    ctx.fillStyle = color;
    ctx.font = "45px fantasy";
    ctx.fillText(text, x, y);
}

// --- MAIN DRAW FUNCTION ---
// This function clears the screen and redraws everything
function render(){
    // 1. Clear the screen (Paint it black)
    drawRect(0, 0, cvs.width, cvs.height, "BLACK");
    
    // 2. Draw the Net
    drawNet();
    
    // 3. Draw the Score
    drawText(user.score, cvs.width/4, cvs.height/5, "WHITE");
    drawText(com.score, 3*cvs.width/4, cvs.height/5, "WHITE");
    
    // 4. Draw the Paddles
    drawRect(user.x, user.y, user.w, user.h, user.color);
    drawRect(com.x, com.y, com.w, com.h, com.color);
    
    // 5. Draw the Ball
    drawCircle(ball.x, ball.y, ball.r, ball.color);
}

// --- COLLISION DETECTION ---
// Check if the Ball (b) hits a Paddle (p)
function collision(b, p){
    p.top = p.y;
    p.bottom = p.y + p.h;
    p.left = p.x;
    p.right = p.x + p.w;
    
    b.top = b.y - b.r;
    b.bottom = b.y + b.r;
    b.left = b.x - b.r;
    b.right = b.x + b.r;
    
    return p.left < b.right && p.top < b.bottom && p.right > b.left && p.bottom > b.top;
}

// --- RESET BALL (WITH DELAY) ---
function resetBall(){
    // 1. Center the ball
    ball.x = cvs.width/2;
    ball.y = cvs.height/2;
    
    // 2. Stop the ball immediately
    ball.velocityX = 0;
    ball.velocityY = 0;
    ball.speed = 5; // Reset speed multiplier

    // 3. Wait 1 second (1000ms), then launch!
    setTimeout(function(){
        // Pick a random direction (Left or Right)
        let direction = (Math.random() > 0.5) ? 1 : -1;
        
        // Start moving
        ball.velocityX = direction * ball.speed;
        ball.velocityY = 5; 
    }, 1000); 
}

// --- UPDATE FUNCTION (NEW) ---
function update(){
    // 1. Move the ball
    ball.x += ball.velocityX;
    ball.y += ball.velocityY;
    
    // 2. AI for Computer Paddle
    // It follows the ball with a delay (0.1)
    com.y += (ball.y - (com.y + com.h/2)) * 0.1;
    
    // 3. Wall Collision (Top/Bottom)
    if(ball.y - ball.r < 0 || ball.y + ball.r > cvs.height){
        ball.velocityY = -ball.velocityY;
    }
    
    // 4. Determine which paddle we are checking (User or Computer)
    let player = (ball.x + ball.r < cvs.width/2) ? user : com;
    
    // 5. Paddle Collision
    if(collision(ball, player)){
        // Where did the ball hit the paddle?
        let collidePoint = (ball.y - (player.y + player.h/2));
        
        // Normalize the value (between -1 and 1)
        collidePoint = collidePoint / (player.h/2);
        
        // Calculate angle (45 degrees)
        let angleRad = (Math.PI/4) * collidePoint;
        
        // Change X and Y velocity direction
        let direction = (ball.x + ball.r < cvs.width/2) ? 1 : -1;
        ball.velocityX = direction * ball.speed * Math.cos(angleRad);
        ball.velocityY = ball.speed * Math.sin(angleRad);
        
        // Speed up the ball every time it's hit!
        ball.speed += 0.5;
    }
    
    // 6. Scoring (Ball goes past paddle)
    if(ball.x - ball.r < 0){
        com.score++; // Computer scores
        resetBall();
    } else if(ball.x + ball.r > cvs.width){
        user.score++; // User scores
        resetBall();
    }
}

// --- MOUSE CONTROL ---
// Move the user's paddle with the mouse
cvs.addEventListener("mousemove", getMousePos);

function getMousePos(evt){
    let rect = cvs.getBoundingClientRect();
    user.y = evt.clientY - rect.top - user.h/2;
}
// --- GAME LOOP ---
function game(){
    update(); // Do the math
    render(); // Draw the result
}

// --- START THE GAME ---
// Run the game() function 50 times per second (50 FPS)
const framePerSecond = 50;
setInterval(game, 1000/framePerSecond);