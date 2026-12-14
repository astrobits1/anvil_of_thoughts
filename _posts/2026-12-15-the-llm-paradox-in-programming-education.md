---
layout: post
title:  "The LLM paradox in programming education"
date:   2026-12-15 01:28:12 +0530
categories: ai thoughts
---
I recently watched someone highly experienced in low-level systems design try to vibecode a compiler on a livestream. It's not typical to see people with so much experience prompt away trying to get something to work in their very own niche, and so it particularly struck.

I am a low-level systems enthusiast myself who programs hobby projects in operating systems, emulators and such and I'm having a difficult time trying to process what my relationship with LLM coding is supposed to be. Because I have very particular motivations for doing things, I want to learn, I want to understand, and the rest is gratification. 
Straying away from my traditional ways of hand coding feels quite alien and I just haven't been able to get myself to make a switch to an LLM coding agent. 

I wonder, wouldn't it be possible to still understand and learn while building things with an LLM doing the churning? Maybe, I could get all of that knowledge and gratification but with this new 'other way'. 

In principle, yes I believe is possible to generate the project part by part, sit and understand the code, review it, generate some more. And if you do so honestly, you will learn a whole lot. But when the goal is learning and understanding, I think it misses something very crucial. *Implementation* and *architecture* of the code, are two of the main pillars that shape a software and take you from an idea to something that works in the real world. 

Learning to think in terms of both is important, and when you delegate one or both of them when the goal is to learn and understand, whether in your education or as a hobby, you start disconnecting with the *whats* and *whys* of the project. 

<p style="margin-left: 30px;">
   <i>Implementation</i> is the solution, like an answer to simple or complex math question. It could be anything and in and of itself doesn't always demonstrate the technical difficulty of the problem. 
</p>
<p style="margin-left: 30px;">
   <i>Architecture</i> on the other hand is the mental route you took to reach the implementation, the idea behind why the solution holds true, when it breaks and when it holds. It could exist in your head as a chain of thoughts or materialize in the crevices of your code as the glue that holds everything together.
</p>

Oftentimes, implementation and architecture are very closely tied together, one develops with the other and introducing a coding agent can create a disconnect between the two, in trying to understand and absorb this relationship when learning to problem solve.

In software engineering, when in the early stages of learning we tend to largely overlook the architecture part, often times just being completely oblivious to how wildly it can scale at the production level, whether it's the Linux kernel or a large backend server. As the complexity grows, the coding and basic implementation are no longer the challenges that need to be solved, but rather it's architectural problem solving.

In essence, when it comes to outsourcing one or more of these responsibilities, when your prime goal is to learn and understand, it's like learning by reading the solution manual from top to bottom, chapter-wise. It works...kinda, but misses something crucial, building the cognition for discovery and knowing *what questions to ask*. You reach the final implementation, you may even understand it, but the architecture was more than likely handed out to you, and because as a beginner your goal is very likely the architecture discovery itself, knowingly or unknowingly there is a compromise.

<hr>

Coming back to original topic of the guy on the livestream. 
How is this related?

I sat through it and tried to understand what he was prompting and why, as I know he is probably knowledgeable enough to do it all himself already.

What struck me was, the prompts were highly technical, highly specific and something only someone with those kinds of hours and years of experience could produce. Arguing about what compiler optimization pipeline to use and how *exactly* it should differ from how GCC does it because, well, GCC has it's cracks that only someone with that kind of experience could articulate well. 

Of course, wildly atypical compared to seeing most of the vibecoded projects of people who aren't experienced in what they are trying to make.

In order to prompt so well, you would have to be really good at this one thing, that is knowing exactly *what questions to ask*, and turns out its a massive differentiator in productivity multiplication with LLM agents, between someone who is experienced vs someone who isn't. 

So lets imagine for a moment, you want to learn and understand, but deliberately choose to hold back using LLM coding agents and try to isolate training your cognition for hard problems. It's important to make the distinction that so far we have only talked about the role of LLMs as coding agents, the implementers and the architects of the code. Using LLMs as a knowledge source, for self scrutiny, debugging, etc are very different use cases which deserve their own article.

Once comfortable enough, when you are handed over the LLM in industry or whenever you feel like you need productivity, deadlines, etc. You would be much more competent and equipped to develop good software relative to someone who doesn't know what questions to ask with the same LLM. And I think this is one thing that might shape the software engineering job market in the future, but it's only a speculation.

The paradox here is, if you abstain from using LLM coding agents deliberately to isolate and work on your skill as an engineer in knowing what questions to ask, understand the whats and whys of architectural questions. You might fare much better, become a better engineer, and be able to prompt LLMs much more effectively when you finally work with them as compared to someone who didn't.
