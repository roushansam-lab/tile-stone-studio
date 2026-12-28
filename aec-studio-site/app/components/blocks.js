import Link from 'next/link';
export const img=(id,w=1600)=>`https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=85`;
export function Eyebrow({children}){return <p className="eyebrow">{children}</p>}
export function PageIntro({tag,title,desc}){return <section className="page-intro"><Eyebrow>{tag}</Eyebrow><h1 dangerouslySetInnerHTML={{__html:title}}/>{desc&&<p>{desc}</p>}</section>}
export function CTA(){return <section className="cta-band"><div><Eyebrow>HAVE A PROJECT IN MIND?</Eyebrow><h2>Let’s make the details<br/><i>work beautifully.</i></h2></div><Link className="button button-dark" href="/contact">Start a conversation <b>↗</b></Link></section>}
export function ImageCard({image,title,desc,href,number}){return <Link className="image-card" href={href||'/contact'}><div className="image-wrap"><img src={img(image,1000)} alt=""/><span>{number}</span></div><div className="image-card-copy"><div><h3>{title}</h3><p>{desc}</p></div><b>↗</b></div></Link>}
export function SectionHead({tag,title,desc}){return <div className="section-head"><div><Eyebrow>{tag}</Eyebrow><h2>{title}</h2></div>{desc&&<p>{desc}</p>}</div>}
