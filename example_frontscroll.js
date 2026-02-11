let stars = [];

function draw_one_frame(cur_frac) {
  let sun_size = canvasHeight / 2;

  noStroke();
  fill("#212332");
  rect(0, 0, width, height);

  for(let i = 0; i < 100; i++){ 
    stars[i] = new Star(); //creates each new star object
  }

  for( let i = 0; i < stars.length; i++){
    stars[i].draw();
  }


  // sun
  fill("#FF7181");
  ellipse(width / 2, (height / 2) - 20, sun_size);

  let sun_grid = [
    0.2 * height,
    0.25 * height,
    0.3 * height,
    0.35 * height,
    0.4 * height,
    0.45 * height,
    0.5 * height,
  ]

  for(let j = 0; j < sun_grid.length - 1; j++) {
    let cur_sun_line = map(cur_frac, 0, 1, sun_grid[j], sun_grid[j + 1])
    noFill()
    stroke("#212332");
    strokeWeight( 5 + j * 2);

    line(0, cur_sun_line, width, cur_sun_line);
  }

  // floor
  fill("#212332");
  rect(0, height / 2, width, height / 2);

  // horizontal lines
  stroke("#E72996");
  strokeWeight(2.5);
  line(width / 2, height / 2, width / 2, height);
  line(0.465 * width, height / 2, 0.20 * width, height);
  line(0.420 * width, height / 2, -0.2 * width, height);
  line(0.535 * width, height / 2, 0.80 * width, height);
  line(0.570 * width, height / 2, 1.2 * width, height);

  strokeWeight(10);
  let grid_points = [
    0.498 * height,
    0.5 * height,
    0.53 * height,
    0.60 * height,
    0.75 * height,
    1.01 * height
  ]

  if (debugView) {
    stroke(255,0,0);
    strokeWeight(2.5);
    for (let i = 0; i < grid_points.length; i++) {
      line(0, grid_points[i], width, grid_points[i]);
    }
  }

  stroke("#FC85F4");
  
  for (let i = 0; i < grid_points.length - 1; i++) {
    let cur_grid_line = map(cur_frac, 0, 1, grid_points[i], grid_points[i + 1])
    strokeWeight(2.5 + i * 2);
    line(0, cur_grid_line, width, cur_grid_line);
  }
}

//this is the star class
class Star{
  constructor() {
    //constructor which has the random x and y position of star the random size of the star and the randomness of the blinking
      this.starSize = random(0.25, 1.8); //variable for the size of the star
      this.xPos = random(960); //variable for the x position of the star
      this.yPos = random(500); //variable for the y position of the star
      this.blinker = random(0,359); //variable for the blinking of the star
      
  }
  //draw method which draws the the star in a random spot in the window, the speed in which the stars blink at and the the size of the each star
  draw() {
      this.blinker = this.blinker + 0.3; //adds to the blinking
      var scale = this.starSize + cos(this.blinker) * 2; //makes the star larger as it blinks. this makes the star gradually blink larger
      noStroke(); //gives it no stroke
      fill(255); //white
      ellipse(this.xPos, this.yPos, scale,scale); // draws the star with the randomly given parameters
          }  

}