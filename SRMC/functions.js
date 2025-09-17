export var count = 0;
export var count2 = 0;

//Counts for each specific nuisance alarm
export var cfnCount = 0;
export var hardwareCount = 0;
export var aCount = 0;


export var alarms=[
['Alarm 1 -', 'I/O', 'General I/O Failure', 'Hardware-5'],
['Alarm 2 -', 'equipment', 'Equipment System Failure','Category-8'],
['Alarm 3 -', 'controls', 'Controls System Failure', 'Category-6'],
['Alarm 4 -', 'CFN', 'Change From Normal Value', 'Category-9'],
['Alarm 5 -', 'ADV', 'pressure on pipe', 'Advisory-7'],
['Alarm 6 -', 'CFN', 'Change From Normal Value', 'Category-9']
];

export var nuisanceAlarms = [];




//Specific arrays for specific nuisance alarms
export var cfnAlarms = [];
export var harAlarms = [];
export var adAlarms = [];

export function pushAlarm(){
	if(alarms[count][1]=="CFN"){
		//nuisance alarm
		//display on right side

		nuisanceAlarms[count2]= alarms[count][0]+" "+alarms[count][1]+" "+alarms[count][3];

    //Updates array with all CFN alarms
    cfnAlarms[cfnCount]= alarms[count][0]+" "+alarms[count][1]+" "+alarms[count][2]+" "+alarms[count][3]+"<br>";

    /*console.log(cfnAlarms);*/
		console.log(nuisanceAlarms);

		count2++;
		cfnCount++;
		var cfnStat = document.getElementById("CFN").innerHTML = cfnCount;
	}
	else if(alarms[count][3]=="Hardware-5"){
		//nuisance alarm
		//display on right side
		

		nuisanceAlarms[count2]=alarms[count][0]+" "+alarms[count][1]+" "+alarms[count][3];
    
    //Updates array with all hardware alarms
    harAlarms[hardwareCount]= alarms[count][0]+" "+alarms[count][1]+" "+alarms[count][2]+" "+alarms[count][3];

    console.log(harAlarms);
		console.log(nuisanceAlarms);
		count2++;
		hardwareCount++;
		var hardwareStat = document.getElementById("IOF").innerHTML = hardwareCount;
	}
	else if(alarms[count][3]=="Advisory-7"){
		//nuisance alarm
		//display on right side
		

		nuisanceAlarms[count2]=alarms[count][0]+" "+alarms[count][1]+" "+alarms[count][3];

    adAlarms[aCount]= alarms[count][0]+" "+alarms[count][1]+" "+alarms[count][2]+" "+alarms[count][3];

		console.log(nuisanceAlarms);
		count2++;
		aCount++;
		var advisoryStat = document.getElementById("ADVY").innerHTML = aCount;
	}
	else
	{
		//real alarm
		//display on left side
		var table = document.getElementById("alarms");
		  var row = table.insertRow(0);
		  var cell1 = row.insertCell(0);
		  var cell2 = row.insertCell(1);
      var cell3 = row.insertCell(2);

      //Timestamp
      const now = new Date();
      const estTime = now.toLocaleString("en-US", {
        timeZone: "America/New_York",
        hour12: true,
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit"
      });
      var holder = 'ack'+count;

		  cell1.innerHTML = alarms[count][0] + "<br>";
      cell2.innerHTML = alarms[count][2] + " - " + alarms[count][3] + "<br><span style='font-size: 12px;'>Time: " + estTime + "</span";
      cell3.innerHTML = "<img onclick='changeCell("+count+")' id="+holder+" src='media/alarm.gif' style='width:50%'>";
      cell3.classList.add("description-cell");
		
	}
	count++;
}

export function changeCell(value){
  img = document.getElementById("ack"+value);
  img.src="media/Acknowledged.png";
  img.style.width = "70px";  // Shrink to 50px width
  img.style.height = "auto"; // Maintain aspect ratio
  }

/*
//The pop up issue in the question
// Open the popup
function openPopup() {
    document.getElementById('popup').style.display = 'block';
    displayCFNNoti();
}

// Close the popup
function closePopup() {
    document.getElementById('popup').style.display = 'none';
}
*/

export function displayCFNNoti(){
  window.open('CFNAlarms.html', '_blank');
}
