# Builds docs/index.html (static GitHub Pages site) from index.html
import re
EXEC='https://script.google.com/macros/s/AKfycbwm8DseB_wU5S8G3pGMZ0VRqhRXm8XKB_Irb6QWSbs1Gu5t2JhfKUXnMZ7DM3WMxYIu/exec'
URL='https://dhruvagupta-ind.github.io/anshika-weds-dhruva/'
s=open('index.html').read()
head=f'''<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>Anshika &amp; Dhruva · Wedding · 15–16 Feb 2027</title>
<meta name="description" content="You're invited! 15–16 February 2027 · Fort Dadhikar, Alwar. Open your invitation, see the events and RSVP.">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Anshika weds Dhruva">
<meta property="og:title" content="Anshika &amp; Dhruva are getting married 💍">
<meta property="og:description" content="15–16 February 2027 · Fort Dadhikar, Alwar. Tap to open your invitation, see the events and RSVP.">
<meta property="og:url" content="{URL}">
<meta property="og:image" content="{URL}og3.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#3A0A18">
<link rel="icon" href="og3.jpg">
<script>window.EXEC = '{EXEC}';</script>
'''
s=re.sub(r'<title>.*?</title>\s*','',s,flags=re.S)
s=re.sub(r'<meta charset="[^"]*">\s*','',s)
s=s.replace('<head>','<head>\n'+head,1)
open('docs/index.html','w').write(s)
print('built',len(s))
