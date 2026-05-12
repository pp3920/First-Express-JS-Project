What is the difference between res.send() and res.sendFile()? When would you use one over the other?
res.send() : sends data directly to the browser. You can send Text, html string , json, objects.
res.sendFile() : is used to send actual file from your computer or server.

When to use them
Use res.send() when sending simple data or API responses.
Use res.sendFile() when serving complete files like HTML pages.

Why is the path module necessary when serving files? What could go wrong if you just used a relative path like 'public/index.html'?

The path module helps create safe and correct file paths that work on all operating systems.
path.join(__dirname, "public", "index.html")
'public/index.html'

problems can happen because:

the server may look in the wrong folder
different operating systems use different path styles
the app can break if the project runs from another directory

Using path.join() with __dirname ensures the correct absolute path is always used.

How would you add a third page (e.g., a menu page) to this server? What steps would you take?
Inside the public folder we can create a new html page. 

<h1>Menu Page</h1>
<p>Welcome to the menu page</p>


Add a new Express Route

app.get("/menu", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "menu.html"))
})

start server and visit the Route.