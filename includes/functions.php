<?php
function biz_techs_shortcode_plugin_header_text() {
    
	echo"<div id=\"fixedheaderBar\">";
	
	 echo"<a id=\"removeHeaderBar\">removebar</a>";
	 echo"<marquee style=\"background red;position: absolute;zinex: 100; \" > We Make your Business Work Like a fortune 500 company.</marquee>";

 echo"</div>";
}
add_action( 'wp_body_open', 'biz_techs_shortcode_plugin_header_text' );

