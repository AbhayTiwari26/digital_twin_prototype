// script.js

const voltage = document.getElementById("voltage");
const temp = document.getElementById("temp");
const current = document.getElementById("current");
const health = document.getElementById("health");
const statusText = document.getElementById("status");

const ctx = document.getElementById("myChart");

let labels = [];
let tempData = [];

const chart = new Chart(ctx, {
  type: 'line',
  data: {
    labels: labels,
    datasets: [{
      label: 'Temperature',
      data: tempData,
      borderColor: '#00bfff',
      borderWidth: 3,
      tension: 0.4
    }]
  },
  options: {
    responsive: true,
    plugins: {
      legend: {
        labels: {
          color: 'white'
        }
      }
    },
    scales: {
      x: {
        ticks: {
          color: 'white'
        }
      },
      y: {
        ticks: {
          color: 'white'
        }
      }
    }
  }
});

function updateData(){

  let v = Math.floor(Math.random()*20)+220;
  let t = Math.floor(Math.random()*50)+40;
  let c = (Math.random()*5+4).toFixed(1);
  let h = Math.floor(100 - (t/2));

  voltage.innerText = v + "V";
  temp.innerText = t + "°C";
  current.innerText = c + "A";
  health.innerText = h + "%";

  const time = new Date().toLocaleTimeString();

  labels.push(time);
  tempData.push(t);

  if(labels.length > 10){
    labels.shift();
    tempData.shift();
  }

  chart.update();

  // AI STATUS

  if(t > 80){
    statusText.innerText = "⚠ AI Detected Overheating Risk";
    statusText.style.color = "red";
  }
  else if(t > 65){
    statusText.innerText = "⚠ Warning: High Temperature";
    statusText.style.color = "yellow";
  }
  else{
    statusText.innerText = "✅ System Running Normally";
    statusText.style.color = "#00ff99";
  }

}

setInterval(updateData,2000);
updateData();