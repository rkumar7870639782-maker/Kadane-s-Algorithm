let chart;

function analyze(){

    let runs =
    document
    .getElementById("overs")
    .value
    .split(",")
    .map(Number);

    if(runs.length < 4){
        alert("Enter at least 4 overs");
        return;
    }

    // TOTAL SCORE

    let total =
    runs.reduce((a,b)=>a+b,0);

    let runRate =
    (total/20).toFixed(2);

    // BEST 3 OVERS

    let best3 = -Infinity;
    let best3Start = 0;

    for(let i=0;i<=runs.length-3;i++){

        let sum =
        runs[i] +
        runs[i+1] +
        runs[i+2];

        if(sum > best3){
            best3 = sum;
            best3Start = i;
        }
    }

    // BEST 4 OVERS

    let best4 = -Infinity;
    let best4Start = 0;

    for(let i=0;i<=runs.length-4;i++){

        let sum =
        runs[i] +
        runs[i+1] +
        runs[i+2] +
        runs[i+3];

        if(sum > best4){
            best4 = sum;
            best4Start = i;
        }
    }

    // WORST 4 OVERS

    let worst4 = Infinity;
    let worst4Start = 0;

    for(let i=0;i<=runs.length-4;i++){

        let sum =
        runs[i] +
        runs[i+1] +
        runs[i+2] +
        runs[i+3];

        if(sum < worst4){
            worst4 = sum;
            worst4Start = i;
        }
    }

    // HIGHEST OVER

    let highest =
    Math.max(...runs);

    let highestOver =
    runs.indexOf(highest)+1;

    // LOWEST OVER

    let lowest =
    Math.min(...runs);

    let lowestOver =
    runs.indexOf(lowest)+1;

    // POWERPLAY

    let powerplay =
    runs.slice(0,6)
    .reduce((a,b)=>a+b,0);

    // MIDDLE OVERS

    let middle =
    runs.slice(6,15)
    .reduce((a,b)=>a+b,0);

    // DEATH OVERS

    let death =
    runs.slice(15,20)
    .reduce((a,b)=>a+b,0);

    // KADANE ALGORITHM

    let maxBag = 0;
    let tempBag = 0;

    for(let num of runs){

        tempBag += num;

        maxBag =
        Math.max(maxBag,tempBag);

        if(tempBag < 0){
            tempBag = 0;
        }
    }

    // VERDICT

    let verdict = "";

    if(total >= 200){
        verdict = "🔥 Excellent IPL Score";
    }
    else if(total >= 170){
        verdict = "💪 Competitive Score";
    }
    else if(total >= 150){
        verdict = "🙂 Average Score";
    }
    else{
        verdict = "⚠️ Below Par Score";
    }

    // PREDICTION

    let prediction = "";

    if(powerplay >= 60){
        prediction = "Projected Score: 210+";
    }
    else if(powerplay >= 50){
        prediction = "Projected Score: 180-200";
    }
    else if(powerplay >= 40){
        prediction = "Projected Score: 160-180";
    }
    else{
        prediction = "Projected Score: Below 160";
    }

    // STRONGEST PHASE

    let strongestPhase = "";
    let strongestRuns =
    Math.max(
        powerplay,
        middle,
        death
    );

    if(strongestRuns === powerplay){
        strongestPhase = "Powerplay";
    }
    else if(strongestRuns === middle){
        strongestPhase = "Middle Overs";
    }
    else{
        strongestPhase = "Death Overs";
    }

    // SHOW RESULTS

    document.getElementById("results")
    .innerHTML = `

    <div class="card">
        <h3>Total Score</h3>
        <h2>${total}</h2>
    </div>

    <div class="card">
        <h3>Run Rate</h3>
        <h2>${runRate}</h2>
    </div>

    <div class="card">
        <h3>Verdict</h3>
        <h2>${verdict}</h2>
    </div>

    <div class="card">
        <h3>Prediction</h3>
        <h2>${prediction}</h2>
    </div>

    <div class="card">
        <h3>Best 3 Overs</h3>
        <h2>${best3}</h2>
        <p>Overs ${best3Start+1}-${best3Start+3}</p>
    </div>

    <div class="card">
        <h3>Best 4 Overs</h3>
        <h2>${best4}</h2>
        <p>Overs ${best4Start+1}-${best4Start+4}</p>
    </div>

    <div class="card">
        <h3>Worst 4 Overs</h3>
        <h2>${worst4}</h2>
        <p>Overs ${worst4Start+1}-${worst4Start+4}</p>
    </div>

    <div class="card">
        <h3>Highest Over</h3>
        <h2>Over ${highestOver}</h2>
        <p>${highest} Runs</p>
    </div>

    <div class="card">
        <h3>Lowest Over</h3>
        <h2>Over ${lowestOver}</h2>
        <p>${lowest} Runs</p>
    </div>

    <div class="card">
        <h3>Powerplay</h3>
        <h2>${powerplay}</h2>
    </div>

    <div class="card">
        <h3>Middle Overs</h3>
        <h2>${middle}</h2>
    </div>

    <div class="card">
        <h3>Death Overs</h3>
        <h2>${death}</h2>
    </div>

    <div class="card">
        <h3>Strongest Phase</h3>
        <h2>${strongestPhase}</h2>
        <p>${strongestRuns} Runs</p>
    </div>

    <div class="card">
        <h3>Kadane Momentum</h3>
        <h2>${maxBag}</h2>
    </div>
    `;

    // CHART

    let colors = [];

    for(let i=0;i<runs.length;i++){

        if(
            i >= best4Start &&
            i < best4Start+4
        ){
            colors.push("green");
        }
        else if(
            i >= worst4Start &&
            i < worst4Start+4
        ){
            colors.push("red");
        }
        else{
            colors.push("skyblue");
        }
    }

    if(chart){
        chart.destroy();
    }

    chart = new Chart(
        document.getElementById("scoreChart"),
        {
            type:"bar",

            data:{
                labels:runs.map(
                    (_,i)=>`Over ${i+1}`
                ),

                datasets:[{
                    label:"Runs Per Over",
                    data:runs,
                    backgroundColor:colors
                }]
            },

            options:{
                responsive:true,

                plugins:{
                    title:{
                        display:true,
                        text:"Green = Best 4 Overs | Red = Worst 4 Overs"
                    }
                }
            }
        }
    );
      }
