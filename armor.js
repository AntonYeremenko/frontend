let main = document.getElementById('main');
main.innerHTML =
`
<h1><i>Reef Bloom Armor</i></h1>
`;

let content_picture = document.getElementById('content_picture');
content_picture.innerHTML =
`
<a href="img/armor_attr_wiki.png">
	<img id="picture_armor" src="img/armor_attr_wiki.png" alt="armor_attr_wiki">
</a>
`;

let content_table = document.getElementById('content_table');
content_table.innerHTML =
`
<h2>Table of contents:</h2>
<ul>
	<li><a href="#description">Description</a></li>
	<li><a href="#hands">Hands</a></li>
	<li><a href="#body">Body</a></li>
	<li><a href="#legs">Legs</a></li>
	<li><a href="#effects">Effects</a></li>
</ul>
`;

let description = document.getElementById('description');
description.innerHTML =
`
<h2>Description</h2>
<p>The Reef Bloom Armor is an armor set located in
<a href="main.html" target="_blank">Paint Reef</a>.
<br>Its Lore is <i>"The Handpaint does not pierce to harm, it pierces to learn one's shape, from the inside."</i>
<br>Its set bonus is that Parry applies Attunement stacks and its damage is increased.	
</p>`;

let armors = document.getElementById('armors');
armors.innerHTML =
`
<h2>Armors</h2>
<table>
 	<tr>
    	<td>
			<svg height="50%" width="50%" id="hands">
				<image x="0%" y="0%" width="100%" height="90%" href="img/hands_attr_wiki.png" alt="hands_attr_wiki" />
				<text x="0%" y="95%">Reef Bloom Hands</text>
			</svg>
    	</td>
    	<td>
			<svg height="50%" width="50%" id="body">
				<image x="0%" y="0%" width="100%" height="90%" href="img/body_attr_wiki.png" alt="body_attr_wiki" />
				<text x="0%" y="95%">Reef Bloom Body</text>
			</svg>
    	</td>
    	<td>
			<svg height="50%" width="50%" id="legs">
				<image x="0%" y="0%" width="100%" height="90%" href="img/legs_attr_wiki.png" alt="legs_attr_wiki" />
				<text x="0%" y="95%">Reef Bloom Legs</text>
			</svg>
    	</td>
 	</tr>
</table>
`;

let effects = document.getElementById('effects');
effects.innerHTML =
`
<h2>Effects</h2>
<p>Hands: +1 Pliability</p>
<p>Body: +2 Pliability</p>
<p>Legs: +1 Pliability</p>
`;