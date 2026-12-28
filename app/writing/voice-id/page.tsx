import { essay } from "./essay";
import { EssayJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ ...essay, type: "article", ownImage: true });

// The words are Teresa’s own. Change them only when Teresa asks.
export default function VoiceId() {
  return (
    <article className="essay wrap">
      <EssayJsonLd {...essay} />
      <h1>{essay.title}</h1>
      <p className="essay-sub">{essay.about}</p>
      <section id="the-pitch" data-toc="The pitch">
        <p className="essay-date">
          <span>Essay, <time dateTime={essay.published}>December 27, 2026</time></span>{" "}
          <span>{essay.minutes} min read</span>
        </p>
        <div>
          <p>After studying a swallowing exercise game for older adults, I worked on a separate product management project about swallowing difficulties as an extension. I was drafting an elevator pitch for that project, and AI suggested this opening.</p>
          <blockquote>A 71-year-old who needs extra water to get food down and has quietly stopped joining steak night. She calls it aging, not a warning sign.</blockquote>
          <p>I would probably have said “dinner with her family,” for I’m from Taiwan, and “Steak night” seems to be an imagery of American culture rather than my own lived one. Despite the hesitance, I liked how specific it was, and that last sentence said so much in so few words, which was exactly what I needed for an elevator pitch.</p>
          <p>I used it. When I read it again later, I marked it “Doesn’t sound like me.”</p>
          <figure>
            <img src="/writing/voice-id/pitch.webp" width={1204} height={602} loading="lazy" alt="The entry quotes the pitch and is marked “Doesn’t sound like me.” The reason says it sounds more like AI and more polished, and that “steak night” sounds very US-specific. It also says the last sentence is succinct and powerful, so I liked it." />
            <figcaption>My first Voice ID entry about the pitch. The log summarizes my reasons for keeping a line I’d marked “Doesn’t sound like me.”</figcaption>
          </figure>
          <p>English is my second language. I pick up expressions from friends, professors and articles I read. Now I pick them up from AI too, thinking that the LLMs are better trained English writers than me. Sometimes people tell me that something I wrote on my own sounds like AI. With shock, it makes me wonder how I recognize my own voice in the first place.</p>
        </div>
      </section>
      <section id="sound-like-me" data-toc="Sound like me?">
        <h2>Does this sound like me?</h2>
        <div>
          <p>In Human-AI Partnership, a course I took at the University of Washington, I designed a weekly exercise called Voice ID Check. I wanted to understand what I was picking up on when I recognized myself in a sentence. Why did some words feel like mine and others feel borrowed?</p>
          <p>I thought that if I could explain those choices, I could put them in a file and give it to any AI tool to help it write more like me. With caution though, the goal wasn’t so that AI can forever generate my writings for me, but just to accomplish smoother Human-AI partnership experience in writing with AI being a thinking and critique partner, and you know, optimizing efficiency.</p>
          <p>I spent four weeks on the project. For three of those weeks, I tried Voice ID on my own writing and changed the exercise as I went. That was my introduction to autobiographical design.</p>
          <p>Each week, I asked AI to choose three excerpts for me to review, one each from my professional work, correspondence and personal messages. I marked each one “Sounds like me,” “Doesn’t sound like me” or “Mixed,” then explained why.</p>
          <p>At first, I dictated my answers in a chat. I couldn’t tell where my notes went or whether AI had changed my wording. A peer in our studio suggested using a form for session documentation so I could go back and read exactly what I’d recorded.</p>
          <p>In week two, AI showed me a text that started with “just wanna give you a heads up.” That sounded like something I’d say. But who was I writing to? What was I giving them a heads-up about? I marked it “Mixed.” The next week I added a line of context to each excerpt.</p>
          <figure>
            <img src="/writing/voice-id/week-3.webp" width={1268} height={650} loading="lazy" alt="An entry from Friday, November 6, 2026, marked “Sounds like me.” It quotes my reflection about how quickly our brain understands a gesture. The reason says some parts don’t flow well, which feels more human, and that the sentence did not capture what I tried to express." />
            <figcaption>My Week 3 Voice ID check. I added a line of context about where the words came from and what I was trying to describe.</figcaption>
          </figure>
          <p>One entry came from a reflection I dictated for an interaction design project. I’d been trying to describe a head movement precisely enough for a computer to recognize it. Only when I had to break the movement down did I realize how much detail my brain could pick up in a split second.</p>
          <p>I recognized the way I talked. I also remembered feeling frustrated because the sentence didn’t quite say what I meant.</p>
          <p>With the elevator pitch, I liked the wording and barely recognized myself in it (even though it strengthened what I wanted to convey). Here I recognized myself right away and still wanted to rewrite it.</p>
        </div>
      </section>
      <section id="borrowing" data-toc="Borrowing or copying?">
        <h2>When does borrowing become copying?</h2>
        <div>
          <p>If a friend had said “steak night” and I’d used it in my pitch, would I have spent this much time thinking about it?</p>
          <p>Talking it through with my peers helped me draw a line for myself. If I can explain what I brought to a sentence and why I kept someone else’s wording, I feel comfortable owning that choice. When I take the wording without even noticing, I start to feel like I’m copying.</p>
          <p>In the pitch, I wanted people to understand how someone could change what she ate and who she ate with and still think she was just getting older. “Steak night” gave the audience a way to picture what she’d stopped doing. I could explain why I kept it even though I’d checked “Doesn’t sound like me.”</p>
        </div>
      </section>
      <section id="my-own-writing" data-toc="My own writing">
        <h2>What I could hear in my own writing</h2>
        <div>
          <p>Before Voice ID Check, I would have told you I recognized my writing by my word choice, punctuation and grammar patterns. I tend to write short, direct sentences and use a lot of commas. Four weeks later, I would have given you the same answer.</p>
          <p>I never made the file I wanted. I could name a few habits, but I still didn’t have a framework for deciding what made a piece of writing sound like me, or, what “my voice” is.</p>
          <p>By the third week of collecting excerpts, I wasn’t seeing any new patterns. In my course reflection, I wondered whether I’d reached “a saturation of self-awareness.”</p>
          <p>I’d taken an inductive approach (casual), looking for patterns in my explanations of why a line felt familiar or unfamiliar. I was the only person coding those notes. Maybe I’d reached the limit of what I could notice on my own with the questions I was asking.</p>
          <p>Or maybe it had more to do with the sample. I’d only reviewed nine sentence-level excerpts, all selected by AI. I don’t know what it left out or whether it favored certain kinds of sentences. I also never tried coding a whole paragraph. How do I lead into an idea? When do I stop explaining and trust the reader to follow? I’d have a hard time answering either question from a sentence in isolation.</p>
        </div>
      </section>
      <section id="a-reader" data-toc="What a reader heard">
        <h2>What a reader heard</h2>
        <div>
          <p>A peer who reviewed my product management work told me she could tell the thinking was mine when she asked me questions. But when she read the write-ups on their own, they sounded like AI to her.</p>
          <p>She suggested I study the patterns people associate with <a href="https://www.pangram.com/blog/comprehensive-guide-to-spotting-ai-writing-patterns" target="_blank" rel="noopener">AI writing</a> so I could recognize when several showed up together in my work. I started thinking about someone opening my portfolio for the first time. If the writing gives them a reason to doubt that I did the work, will I ever get to answer their questions?</p>
        </div>
      </section>
      <section id="next" data-toc="What I’d try next">
        <h2>What I’d try next</h2>
        <div>
          <p>I’d like to read the same passages twice. On the first pass, I’d mark what I notice on my own. On the second, I’d try a deductive approach, starting with features researchers have used to study voice in second-language writing. Then I’d compare what I noticed each time.</p>
          <p>One place I’d start is <a href="https://journals.sagepub.com/doi/10.1177/0265532212456965" target="_blank" rel="noopener">Cecilia Guanfang Zhao’s work on voice in argumentative writing</a>. Her rubric considers how writers present their ideas and bring the reader into the argument. I’m curious which of those features would help me write a case study and which would make little sense in a text to a friend.</p>
          <p>I’d also like to ask other people who write in a second language to bring a passage they hesitated over. What made them hesitant? Who were they picturing as they wrote it? The three categories I built into Voice ID Check came from my own life. I’d like to see how other writers group their examples.</p>
          <p>And there’s a question I left out of the form. Alongside “Does this sound like me?” I’d now ask, “Is this how I want to sound?”</p>
          <p>I keep thinking about “steak night.” If I use it again a year from now, without asking AI for help, will it sound like me then?</p>
        </div>
      </section>
      <section className="essay-note">
        <h2>AI Use Disclosure</h2>
        <p>I used AI to draft this essay from my course notes and reflections. I revised it in my own words and added what was missing so it reflects what happened and how I think about it.</p>
      </section>
    </article>
  );
}
