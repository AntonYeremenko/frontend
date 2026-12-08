let main = document.getElementById('main');
main.innerHTML =
`
<h1><i>Progression Tracker</i></h1>
`;

let content_table = document.getElementById('content_table');
content_table.innerHTML =
`
<h2>Table of contents:</h2>
<ul>
	<li><a href="#description">Description</a></li>
	<li><a href="#trackersave">Tracker (save)</a></li>
	<li><a href="#trackerload">Tracker (load)</a></li>
	<li><a href="#comment">Comment</a></li>
</ul>
`;

let description = document.getElementById('description');
description.innerHTML =
`
<h2>Description</h2>
This is a progression tracker for
<a href="main.html" target="_blank">Paint Reef</a> area of Grime 2.
`;

let trackersave = document.getElementById('trackersave');
trackersave.innerHTML =
`
<h2>Tracker (save)</h2>
<form id="progress" action="">
  	<a href="Reef_Bloom_Armor.html#hands" target="_blank">Hands</a>:
  	<select name="hands">
  	<option value="0">Dont Have</option>
  	<option value="1">Have</option>
	</select><br>

  	<a href="Reef_Bloom_Armor.html#body" target="_blank">Body</a>:
  	<select name="body">
  	<option value="0">Dont Have</option>
  	<option value="1">Have</option>
	</select><br>

  	<a href="Reef_Bloom_Armor.html#legs" target="_blank">Legs</a>:
  	<select name="legs">
  	<option value="0">Dont Have</option>
  	<option value="1">Have</option>
	</select><br>

  	<a href="Bustling_Barrier.html" target="_blank">Bustling Barrier</a>:
  	<select name="barrier">
  	<option value="0">Havent Defeated</option>
  	<option value="1">Defeated</option>
	</select><br>

  	<a href="Fleeting_Caress.html" target="_blank">Fleeting Caress</a>:
  	<select name="caress">
  	<option value="0">Havent Defeated</option>
  	<option value="1">Defeated</option>
	</select><br>

  	<a href="Marahs_Shell" target="_blank">Marah's Shell</a>:
  	<select name="marah">
  	<option value="0">Havent Defeated</option>
  	<option value="1">Defeated</option>
	</select>
</form>
<br>
<button type="button" onclick="downloadProgress()">Save Progress</button>
`

let trackerload = document.getElementById('trackerload');
trackerload.innerHTML =
`
<h2>Tracker (load)</h2>
<input type="file" name="inputfile" id="progressload">
<br>

<pre id="results"></pre>

`

document.getElementById('progressload')
	.addEventListener('change', function () {
		let fr = new FileReader();
		fr.onload = function () {
			let res = fr.result;
			let vals = [res[10],res[21],res[32],res[46],res[59],res[71]];
			let items = ['<a href="Reef_Bloom_Armor.html#hands" target="_blank">Hands</a>',
			'<a href="Reef_Bloom_Armor.html#body" target="_blank">Body</a>',
			'<a href="Reef_Bloom_Armor.html#legs" target="_blank">Legs</a>',
			'<a href="Bustling_Barrier.html" target="_blank">Bustling Barrier</a>',
			'<a href="Fleeting_Caress.html" target="_blank">Fleeting Caress</a>',
			'<a href="Marahs_Shell.html" target="_blank">Marahs Shell</a>'];
			let sum = 0;
			let out = "";
			for(var i=0; i<vals.length; i++){sum += items[i];}
			if(sum==1*vals.length){
				out = "You have collected everything! Good job!";
			} else {
				out = "You need these things for 100% completion:\n";
				for(var i=0; i<vals.length; i++){
					if(vals[i]==0){
						out += items[i] + '\n';
					}
				}
			}
			document.getElementById('results').innerHTML = out;
		}
		fr.readAsText(this.files[0]);
	});


let comment = document.getElementById('comment');
comment.innerHTML =
`
<h2>Leave a comment!</h2>
<form id="comment_form">
  Nickname: <input type="text" name="nick"><br>
  Comment: <textarea name="comment"></textarea>
</form>

<button type="button" onclick="downloadTextFile()">Export Comment</button>
`

function downloadTextFile() {
  var elements = document.getElementById("comment_form").elements;
  var obj = {};
  for(var i=0; i<elements.length; i++){
  	var item = elements.item(i);
  	obj[item.name] = item.value;
  }
  var text = JSON.stringify(obj)
  var blob = new Blob([text], { type: 'text/plain' });
  var link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = 'myComment.txt';
  link.click();
}

function downloadProgress() {
  var elements = document.getElementById("progress").elements;
  var obj = {};
  for(var i=0; i<elements.length; i++){
  	var item = elements.item(i);
  	obj[item.name] = item.value;
  }
  var text = JSON.stringify(obj)
  var blob = new Blob([text], { type: 'text/plain' });
  var link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = 'myProgress.txt';
  link.click();
}