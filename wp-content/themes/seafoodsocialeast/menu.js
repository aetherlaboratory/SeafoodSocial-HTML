
function removeTrailingSlash(url) {
  return url.replace(/\/$/, '');
}

$(document).ready(function() {
	
	
	// Toggle footer class on menu toggle click
	  $('#menu-btn').click(function() {
		$('.mobile-menu').toggleClass('d-none');
		$(this).toggleClass('active');
	
		// If mobile menu is now visible, restrict scrolling
		if (!$('.mobile-menu').hasClass('d-none')) {
		  restrictScrolling();
		} else {
		  allowScrolling();
		}
	  });
	
	  // Add click listener to close-btn using on()
	  $(document).on('click', '.close-btn', function() {
		$('.mobile-menu').addClass('d-none');
		$('#menu-btn').removeClass('d-none');
		allowScrolling();  // Allow scrolling when menu is closed
	  });
	  
	  
	  // Add click listener to close-btn using on()
		$(document).on('click', '#menu-btn', function() {
		  $('#menu-btn').addClass('d-none');
		});
	
	  var currentUrl = removeTrailingSlash(window.location.href);
	
	  $('.nav-link').each(function() {
		var menuItemUrl = removeTrailingSlash($(this).attr('href'));
	
		if (currentUrl === menuItemUrl) {
		  $(this).addClass('active text-light').attr('aria-current', 'page');
		}
	  });
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	// Get the button
const scrollTopBtn = document.getElementById("scrollTopBtn");

// Show button only after scrolling down
window.addEventListener("scroll", () => {
  if (document.body.scrollTop > 200 || document.documentElement.scrollTop > 200) {
    scrollTopBtn.style.display = "block";
  } else {
    scrollTopBtn.style.display = "none";
  }
});

// Scroll to top when clicked
scrollTopBtn.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth" // smooth scroll animation
  });
});
	
	
	
	
	
	
	});