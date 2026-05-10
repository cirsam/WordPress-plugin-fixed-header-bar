/*
localhostbrowser path
http://localhost/wp-content/plugins/biztechs-shortcode-plugin/assets/css/style.css?ver=1.0.0*/

removebar= document.getElementById("removebar");
removeHeaderBar= document.getElementById("removeHeaderBar");

function handleClick() {
fixedfooterbar= document.getElementById("fixedfooterbar");
fixedfooterbar.classList.add("hide");
}
function handleRemoveHeaderBarClick() {
	alert("got her1");
fixedHeaderBar= document.getElementById("fixedHeaderBar");
alert("got her2");
fixedHeaderBar.classList.add("hide");
alert("got her3");
}



removebar.addEventListener('click', handleClick);
removeHeaderBar.addEventListener('click',handleRemoveHeaderBarClick);

