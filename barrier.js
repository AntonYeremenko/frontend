let main = document.getElementById('main');
main.innerHTML =
`
<h1><i>Bustling Barrier</i></h1>
`;

let content_picture = document.getElementById('content_picture');
content_picture.innerHTML =
`
<a href="img/bustling_barrier_attr_wiki.png">
	<img id="picture" src="img/bustling_barrier_attr_wiki.png" alt="bustling_barrier_attr_wiki">
</a>
`;

let content_table = document.getElementById('content_table');
content_table.innerHTML =
`
<h2>Table of contents:</h2>
<ul>
	<li><a href="#description">Description</a></li>
	<li><a href="#video">Video</a></li>
</ul>
`;

let description = document.getElementById('description');
description.innerHTML =
`
<h2>Description</h2>
<p>Bustling Barrier is a non mandatory boss in
<a href="main.html" target="_blank">Paint Reef</a>, which blocks path to it's main part entrance from the left.
Drops two Hunt Pigments upon defeat.
</p>`;

let video = document.getElementById('video');
video.innerHTML =
`
<h2>Video</h2>
<video width="50%" controls><source src="img/barrier_attr_yt.mp4" type="video/mp4"></video>
`;