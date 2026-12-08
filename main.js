let main = document.getElementById('main');
main.innerHTML =
`
<h1><i>Paint Reef</i></h1>
`;

let content_picture = document.getElementById('content_picture');
content_picture.innerHTML =
`
<a href="img/paint_reef_attr_wiki.jpeg">
	<img id="picture_reef" src="img/paint_reef_attr_wiki.jpeg" alt="paint_reef_attr_wiki">
</a>
`;

let content_table = document.getElementById('content_table');
content_table.innerHTML =
`
<h2>Table of contents:</h2>
<ul>
	<li>
	<a href="#description">Description</a></li>
	<li><a href="#great_prey">Great Prey</a></li>
	<li><a href="#map">Map</a></li>
	<li><a href="#loot">Loot</a></li>
	<li><a href="#tracker">Progression Tracker</a></li>
</ul>
<p><br><br><br><br></p>
`;

let description = document.getElementById('description');
description.innerHTML =
`
<h2>Description</h2>
<p>The Paint Reef can be accessed from the Temple of Hands, either left of Birthplace, or right from the Bound Shell's boss arena. The Paint Reef is split into two sections with different atmospheres: Star Tint, which owes to Shamay's influence, and Blade Tint, which owes to Lahav's influence. The area is mostly focused on platforming, even though there are some difficult enemies as well.
<br>There are three Great Prey: the 
<a href="#barrier">Bustling Barrier</a>, which is how the area can be accessed from the left side, 
<a href="#caress">Fleeting Caress</a>, and a mandatory boss 
<a href="#marah">Marah's Shell</a>.
</p>`;

let great_prey = document.getElementById('great_prey');
great_prey.innerHTML =
`
<h2>Great Prey</h2>
<div class="row">
	<div class="col" id="barrier">
		<img class="great" src="img/bustling_barrier_attr_wiki.png", alt="bustling_barrier_attr_wiki">
		<p><a href="Bustling_Barrier.html" target="_blank">Bustling Barrier</a></p>
	</div>
	<div class="col" id="caress">
		<img class="great" src="img/fleeting_caress_attr_wiki.png", alt="fleeting_caress_attr_wiki">
		<p><a href="Fleeting_Caress.html" target="_blank">Fleeting Caress</a></p>
	</div>
	<div class="col" id="marah">
		<img class="great" src="img/marahs_shell_attr_wiki.png", alt="marahs_shell_attr_wiki">
		<p><a href="Marahs_Shell.html" target="_blank">Marah's Shell</a></p>
	</div>
</div>
<p><br><br><br><br><br><br><br><br><br><br><br><br></p>
`;

let map = document.getElementById('map');
map.innerHTML =
`
<a href="img/map_attr_wiki.png">
	<h2>Map of Paint Reef</h2>
</a>
<img id="map" src="img/map_attr_wiki.png" alt="map_attr_wiki" usemap="#mappy" loading="lazy">
<map name="mappy">
	<area shape="rect" coords="233,166,333,233" alt="" href="Bustling_Barrier.html" target="_blank">
	<area shape="rect" coords="700,420,780,500" alt="" href="Fleeting_Caress.html" target="_blank">
	<area shape="rect" coords="780,580,860,660" alt="" href="Marahs_Shell.html" target="_blank">
	<area shape="rect" coords="1000,410,1080,490" alt="" href="main.html#hands">
	<area shape="rect" coords="1100,360,1180,420" alt="" href="main.html#body">
	<area shape="rect" coords="1000,540,1080,600" alt="" href="main.html#legs">
</map>
`;

let loot = document.getElementById('loot');
loot.innerHTML =
`
<h2>Loot items:</h2>
<ul>
	<img src="img/hands_attr_wiki.png" id="lootimg" alt="hands_attr_wiki" loading="lazy">
	<li id="hands">
	<a href="Reef_Bloom_Armor.html#hands" target="_blank">Reef Bloom Hands</a>
	</li>
	<br><br><br><br><br>

	<img src="img/body_attr_wiki.png" id="lootimg" alt="body_attr_wiki" loading="lazy">
	<li id="body">
	<a href="Reef_Bloom_Armor.html#body" target="_blank">Reef Bloom Body</a>
	</li>
	<br><br><br><br><br>

	<img src="img/legs_attr_wiki.png" id="lootimg" alt="legs_attr_wiki" loading="lazy">
	<li id="legs">
	<a href="Reef_Bloom_Armor.html#legs" target="_blank">Reef Bloom Legs</a>
	</li>
	<br><br><br><br><br>
</ul>
`;

let tracker = document.getElementById('tracker');
tracker.innerHTML =
`
<a href="tracker.html"><h2>Progression Tracker for Paint Reef</h2></a>
`