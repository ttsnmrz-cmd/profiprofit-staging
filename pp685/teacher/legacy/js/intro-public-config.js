// Simulated publication. Read only the explicitly published copy, never the draft.
window.ppIntroConfig={endpoint:'/fixture/card'};
window.fetch=async (url,options)=>{
 const slug=JSON.parse(options.body).p_slug;
 const data=url==='/fixture/card'&&slug==='5ff89a1fe9bd44c68706d1773a00ae18'?JSON.parse(localStorage.getItem('pp685:teacher:mock:v1:published')||'null'):null;
 return Response.json(data);
};
