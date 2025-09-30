let x, y;
let xStep, yStep;
let gravity = 0.6; // A small positive value for downward acceleration
let friction = 0.8; // A value less than 1 to simulate energy loss

function setup() {
  createCanvas(windowWidth, windowHeight);

  // Place the ball at the top-left of the screen
  x = 100;
  y = 0;
  
  // Give it an initial horizontal push, but no vertical speed yet
  xStep = 10;
  yStep = 0;
  
  fill('pink'); 
  noStroke()
}

function draw() {
  background(0);

  //Applying Gravity and Movement

  yStep += gravity;

  //This line makes the ball fall. Each time the code runs, it adds the value of gravity
  
  

  x += xStep;
  y += yStep;
  
  //These lines move the ball. The ball's x and y coordinates are updated by adding its current horizontal speed (xStep) and vertical speed (yStep).
  
  
  
  

  circle(x, y, 20);
  
  //// Draw the circle at its new position everytime it moves a pixel
  
  
  
  

  // --- Check for Boundaries and Bounce ---
  
  
  
  
  
  

  // Check for horizontal boundaries (left and right walls)
  if (x >= width - 10 || x <= 10) { 
    
    //x >= width - 25 checks if the right side of the ball has hit the right edge of the screen.

//x <= 25 checks if the left side of the ball has hit the left edge of the screen.
    
    // The number 10 is half the ball's diameter
    
    // Reverse horizontal direction
    
    
    
    
    
    
    xStep = -xStep;
  
  //requirement to flip the direction
  
  }
  
  // Check for the bottom boundary (the floor)
  if (y >= height - 10) { 
    
    // The number 10 is half the ball's diameter
    
    // Reverse vertical direction
    yStep = -yStep;
    
    
    
    
    
    yStep = yStep * friction;

    // Apply friction to the vertical speed to reduce the bounce height
    
    
    // Reset the ball's position to the floor to prevent it from getting stuck
    y = height - 10;
  }
}