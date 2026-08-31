web api
> set time out
> set interval 
> fetch
> DOM
> console


call stack queue

event loop -> check call stack , if it empty check microtask queue and pick callback from them and push to call back stack , if not present then check call back queue if present pick and push to to call back stack otherwise rest.

callback queue -> hold all web api function such as setTimeout , setInterval ,etc.

microtask queue -> hold promises 

