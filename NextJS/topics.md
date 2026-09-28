# RENDERING TECHNIQUES:-
1. SSR (Server Side Rendering)
2. CSR (Client Side Rendering)
3. SSG (Static Site Generation)
4. Hydration.  https://bard.google.com/chat/e2b5797523706e86
5. ISR (Incremental Site re generation) 


- what is pre-rendering in NextJS? difference between page rendering in browser with NextJS as compared to ReactJS

- If we disable JS from the dev tools, what effect will occur in NextJS and ReactJS app 
- client side navigation (using <Link> component)
- path alias

# how next js handle page generation in dev VS Production environment?  (VERY IMP)
https://bard.google.com/chat/e2b5797523706e86

- meta data
    1. static metadata
    2. template 
    3. dynamic meta data

# From which level in components tree, we can use "use client"?
A) we must try to send minimum amount of JS send to the browser, as we know by using "use client" in a server component send the JS code of this component in a browser (which is known as Hydration). So the Best practice is to apply "use client" in the leaves components in a component tree.

Q) what are server actions in nextjs?