---
layout: post
title:  "Dwelling in Abstractions"
date:   2026-12-03 06:28:12 +0530
categories: operating_systems thoughts
---
Many of us learn to code, and we always start with assumptions of the underlying systems that we just do not question. Or rather, the machinery underneath is so fundamental that questioning it in day to day usage wouldn't make much sense.

We assume the things beneath the surface are stable in the form they are handed to us. 
We create a variable, in a single line of code, but what is this variable? Can this variable just break apart in the middle of execution? What is beneath this fabric of the so called compiler and interpreter that is keeping everything sane and comfortable?

What's a file? Or a program? What even is a button on the screen?

Lets relate it to another set of assumptions we make in our day to day lives, and abstract away knowingly or unknowingly: The universe exists, and the atoms and molecules obey certain laws and forces that we wouldn't expect to break in an ordinary sense. So we assume things and build on them. 

Similarly, computer science and engineering is built on abstractions, layer by layer. And we restrict ourselves to certain layers and assume the documented behavior is met. 

<h2>The Urge</h2>
But of course, the abstractions we have underneath our ordinary computer usage has very careful engineering design. It can be fragile, profound or both. Who wouldn't want to break it apart to see what's inside? 

Maybe start afresh, like a universe of your own. But the laws haven't been defined yet. 

Maybe we could create our own laws, or replicate the ones we understand well from first principles and see the world unfold. 

We could define matter and energy, the fundamental forces. 
The big bang follows, the quarks show up, they follow this careful design blueprint that we created of how they are supposed to interact, regardless of why. Eventually we find clusters, galaxies, planets...and maybe if you take things very far, even *life*, unfold.

<h2>The Engineering Counterpart</h2>
At the fundamental level, for any modern system, there exists a CPU, some memory it can interface with like the RAM. And devices it can communicate with, like the monitor, keyboard, hard drive, etc.

When you turn on your laptop, what happens at the very initial power spark? What really exists in this moment and how do the abstractions like the operating system, processes, the filesystem and eventually the graphics and buttons, then the internet and browser get built layer by layer, almost instantly?

<h2>The Operating System</h2>
The operating system is almost axiomatic, in the sense that given the fundamentals: CPU, RAM and devices, it creates and defines structures out of thin air, that form a coherent functioning organism almost.

The CPU only knows to execute code, it could be the operating system's own code, or the code of an application you just compiled and executed. What it means to even be a *'process'* is defined by the operating system and then imagined such that it creates a boundary between what the user executes and what the OS itself executes for its own functioning. 

Similarly, the hard disk only knows to read and store bytes at certain locations and send and receive it from the motherboard for the CPU to work with. It does not know what a file or a filesystem is. This is an imagined, and then engineered structure by the operating system. An abstraction that makes operation convenient useful, and creates boundaries or the fundamental laws that we all end up working with.

Same goes for the graphics on your screen. The monitor only knows how to turn a pixel on and off and give it some color. The idea of a window, buttons, even moving and clicking of the pointer itself are just abstractions engineered by the display manager that we take for granted. As the mouse itself does nothing but send directional and button signals.

<h2>A Language</h2>
On top of these, sit programming languages. Everything from assembly language to python is just abstractions. Some compilers compile to machine code the CPU can directly execute as *files* (an operating system abstraction), think C or C++. 

Other compilers take much simpler code and convert them to instructions that an interpreter can run.

What is this interpreter? Of course, an abstraction. It's nothing but a program that itself was written and compiled to run on machine code. The job of this program being to act like an instruction executing machine, just like the CPU, but allowing for much more powerful tasks. This gives birth to high level languages like Java and Python.

What are applications then? They are simply inhabitants of this world the operating system created. Gluing all these individual abstractions together. 
And we don't even bat an eye when opening an app on our phone.

<h2>Motivation</h2>
Going back to the part, of breaking things apart and building them. 
The more you learn and understand this intricate skyscraper of abstractions, all connected very closely, that is holding the modern world together with decades of foundational engineering and design.

The stronger is the urge to re-imagine and redefine this universe. 
Imagine building your own abstractions, piece by piece, all the way from just the CPU and RAM existing to a living breathing ecosystem of engineered ideas that interact together and become useful. 

That is, imagine *building your own Operating System*.

And how exactly are you supposed to decide what goes where? That is *your* creative and technical liberty.

*Why?*

Because you can. The more you understand and explore what can be done, the more it seems almost artistic, like a creative canvas you can paint. With the constraint of making the bigger picture work, of course. 

But that constraint is part of the thrill. It demands creative solutions to new problems that arise out of the abstractions you yourself imagine and engineer.

At its core, it can turn into a technical and creative hobby that is more expressive than it looks.
<hr>
These are my two cents on my fascination with abstraction as a concept in computer engineering, how I relate to it with the abstractions of the physical world, and how it has led me to pursue operating system development as a hobby. My goal was articulate this very motivation.
Thanks for reading.


