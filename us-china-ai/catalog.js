'use strict';
const themes=[
 ['key','Overview','grid','downloads quality rd robots top compute'],
 ['models','Models','layers','quality eci times open tests gdp releases'],
 ['science','Research','flask','top impact authors college patent patentsBio'],
 ['compute','Compute','chip','compute deployed power energy chips'],
 ['money','Capital','wallet','private vc funded rd intensity'],
 ['use','Adoption','globe','downloads usage work trial med'],
 ['industry','Industry','factory','robots density sectors output services industry']
]
const range=(start,end)=>Array.from({length:end-start+1},(_,i)=>start+i)
const library={}
function add(key,short,title,unit,ids,rows,question,answer,detail,params={}){
 library[key]={key,short,title,unit,ids,question,answer,detail,rows:rows.map((n,j)=>[params.names?.[j]||raw[n][2],raw[n][3],raw[n][4],n]),...params}
}
add('downloads','Model downloads','Open model downloads','Share of downloads on Hugging Face','O1',range(199,225),
 'How much of China’s lead comes from Qwen?',
 'In August 2024, US models drew four times as many downloads as Chinese models. Chinese models led every month from August 2025 onward. By October 2026, Qwen alone accounted for 55.4% of all downloads in the sample.',
 'Helmcode groups models in the ATOM dataset by the developer’s country. Each snapshot covers the 30 days before the first of the month. Downloads per model are capped at five times the median. The sample grew from 441 to 1,676 models, and the treatment of Mistral changed in the winter of 2024–25. The figures include automated downloads, so one user can account for many downloads.',{pct:true,monthly:true,source:'Helmcode · Hugging Face',decimal:1})
add('quality','Model performance','Top models by country','Artificial Analysis Intelligence Index v5.0.2 · points','D4 D5',[189],
 'Which models score highest overall?',
 'Claude Fable 5.2 Max scored 65, one point ahead of GPT-6.3 Astra Max at 64. Kimi K3.1 Pro and MiniMax-M4 Max tied for first among Chinese models with 47 points each.',
 'The index gives equal weight to four groups of tests. Each bar shows the highest score among models tested from that country. Fable ran with Default Fallback enabled. Compare scores by subtracting them. Dividing one score by the other would overstate what the index can tell us about relative ability.',{pair:['Claude Fable 5.2 Max','Kimi K3.1 Pro / MiniMax-M4 Max'],pts:true,alt:'open'})
add('eci','Epoch index','Top models on Epoch’s index','ECI points · December 2026 edition','M17 M16 D13',[188],
 'Do both rankings pick the same model?',
 'Epoch AI and Artificial Analysis both rank Anthropic’s Claude Fable 5.2 first. On Epoch’s scale, Fable leads Kimi by 11 points.',
 'Epoch recalibrates the scale when the mix of tests changes. The December 2026 ranking and the January 2026 archive use different scales, so they appear in separate charts.',{pts:true,pair:['Claude Fable 5.2','Kimi K3.1 Pro'],alt:'times',source:'Epoch AI'})
add('times','Monthly model scores','Top model scores by month','ECI points · January 6, 2026 archive','D1 D15 D16',range(261,284),
 'How fast was China catching up?',
 'The US had the higher point estimate in all 24 months. Its median monthly lead fell from 7.18 points in 2024 to 4.88 in 2025. Comparing just the two Decembers tells a different story. The gap grew from 5.77 to 6.75 points.',
 'For each month, I took the highest eligible score per country from 496 entries in a single edition of Epoch’s archive. A model qualified if it had a single country attribution and both its release and publication dates fell on or before month-end. The uncertainty intervals overlapped in 15 of 24 months.',{monthly:true,pts:true,source:'Epoch AI · archive',decimal:2,min:110,alt:'eci'})
add('open','Open weights','Top open-weight models','Artificial Analysis Intelligence Index v5.0.2 · points','D4 D12',[190],
 'Who leads when you can download the weights?',
 'China’s Kimi K3.1 Pro ranks first with 47 points. Amazon Ergo from the US follows with 38, ahead of China’s Tencent Hy4 at 35.',
 'Licenses vary. Moonshot requires a separate agreement for some commercial services. The training data can remain private even when the weights are public.',{pair:['Amazon Ergo','Kimi K3.1 Pro'],pts:true,alt:'quality'})
add('tests','Task benchmarks','Performance by task','Share of tasks solved on the selected benchmark','D6 D7 D8 M17 M16',range(191,196),
 'Does the winner change with the task?',
 'Kimi edges out Astra Max on general terminal tasks. Switch to scientific tasks in the terminal and Astra Max leads by 48.6 percentage points.',
 'The first four tests compare Claude Fable 5.2 with Kimi K3.1 Pro. The two terminal tests compare GPT-6.3 Astra Max with Kimi. The general benchmark has 66 tasks and the science benchmark has 70. The evaluators ran each task three times per model.',{pct:true,choices:true,first:0,names:['Coding · MirrorCode','Math · FrontierMath Tier 4 v2','Assembly from photos · Furniture Assembly','Factual accuracy · SimpleQA Verified','General tasks · Terminal-Bench 4.1','Science tasks · Terminal-Bench-Science'],source:'Epoch AI · Artificial Analysis'})
add('gdp','Office work','Workplace tasks','GDPval-AA v2.1 · Elo rating','D10 D5',[197],
 'Can we tell the models apart on office work?',
 'Claude Opus 5.5 Max scored 1,866 ± 26 and Kimi scored 1,860 ± 27. The intervals overlap, so a six-point gap gives us little reason to favor either model.',
 'AI judges compare the files each model produces for 220 tasks across 44 occupations in nine US industries. The benchmark tells us little about productivity gains at actual companies.',{pair:['Claude Opus 5.5 Max','Kimi K3.1 Pro'],pts:true})
add('releases','Notable models','Notable models released','Annual releases tracked by Stanford and Epoch AI','B4',[70],
 'How many models made the list?',
 'US researchers contributed to 24 more notable releases than their Chinese peers. That gives a sense of how broad the research base is. The model performance chart shows how the best systems compare.',
 'A country gets credit if at least one author works there. A single release from an international team can count toward several countries’ totals.',{alt:'quality'})
add('top','Most-cited papers','The 100 most-cited AI papers','Papers per year with at least one author based in each country','B1',range(83,86),
 'Why did the US lead shrink?',
 'In 2021, US researchers appeared on 31 more top papers than Chinese researchers. By 2024, the gap was five. Of that 26-paper shift, 18 came from a decline in the US count and eight from an increase in China’s.',
 'The Stanford AI Index uses OpenAlex to identify the 100 most-cited AI papers published each year. Papers with coauthors in both countries count toward both totals. Recent papers have had less time to accumulate citations.',{source:'Stanford AI Index · OpenAlex'})
add('impact','Nature Index','Research output by country','Nature Index Share · fractional article count across seven fields','N0 N8 N9',[258,259],
 'How broad is China’s lead in research?',
 'Chemistry and applied sciences accounted for 94.6% of China’s net lead in 2025. Exclude those two fields in the calculator, then change how you count coauthored papers to see who leads.',
 'The index covers 177 journals and one conference. Each paper carries one point, divided equally among its authors and then among their institutions. The sample includes research with and without AI, so it cannot isolate AI’s contribution to science.',{decimal:2,source:'Nature Index',scenario:'science'})
add('authors','Researchers','Where NeurIPS authors work','Share of authors with complete career histories','B3',[87,88],
 'Where do leading AI researchers work?',
 'In 2022, the share of authors working in the US was 19 percentage points higher than in China. By 2025, China led by seven points.',
 'The researchers traced the careers of 3,153 authors in 2022 and 10,280 in 2025, covering 33% and 40% of all authors, respectively. The makeup of the sample changed. Workplace and citizenship can differ.',{pct:true,alt:'college'})
add('college','Education','Where NeurIPS authors studied','Share of authors by country of undergraduate degree','B3',[89],
 'Where did researchers train, and where did they stay?',
 'More than half of the authors in the sample earned their bachelor’s degree in China. Of those graduates, 69% worked in China. Among graduates of US institutions, 89% worked in the US.',
 'The sample covers authors with complete career histories. An undergraduate degree tells us where someone studied. Their citizenship and current lab may be elsewhere.',{pct:true,alt:'authors'})
add('patent','Patents','AI patents granted','Share of patents granted worldwide each year','B2',[79],
 'Who gets more patents, and whose patents get cited?',
 'China accounted for nearly three-quarters of AI patents granted in 2024. US patents attracted more citations over 2010–24. Older patents have had longer to accumulate citations.',
 'The count covers granted patents. Assessing the value of those inventions or how widely companies use them requires other evidence.',{pct:true})
add('patentsBio','Research topics','AI research by field','Field’s share of each country’s AI papers','B5',range(91,97),
 'Which fields draw the most AI research?',
 'Engineering accounts for a larger share of Chinese AI papers, while life sciences take a larger share in the US. China published about 6.3 engineering papers per life sciences paper, compared with 1.2 in the US. That puts China’s ratio at 5.2 times the US figure.',
 'Fudan, SAIS, and Nature Research Intelligence classify papers by topic. A paper can fall into more than one category. The percentages describe each country’s research mix. To compare volumes, we would also need the total number of papers.',{choices:true,first:1,pct:true,names:range(91,97).map(i=>raw[i][1]),source:'Fudan · SAIS · Nature Research Intelligence'})
add('compute','Access to compute','Access to AI compute','Computing power available to organizations · China = 1','C2',range(112,114),
 'How much compute can each country use?',
 'Pilz and Khan estimate that US organizations had 3.5 times as much AI compute as their Chinese peers in 2023 and 5.8 times as much in 2025. Using memory bandwidth instead narrows the 2025 ratio to 3.3.',
 'The chart shows the median US-to-China ratio for access to 8-bit computing power, including capacity rented abroad. China is the reference point. The ratio gives no absolute chip counts. Reconstructing the 2023 and 2024 estimates required stronger assumptions.',{ratio:true,source:'Pilz and Khan · CTS',scenario:'compute'})
add('deployed','AI accelerators','Installed AI accelerators','Millions of NVIDIA B300 equivalents','C2',[109,110,111],
 'Where is the hardware?',
 'The US has far more computing power installed within its borders. Renting capacity abroad narrows that gap for Chinese organizations.',
 'One unit corresponds to the peak 8-bit performance of an NVIDIA B300. The figures are rounded median estimates by installation location. Dividing the two medians can give a different result from taking the median of the ratios.',{alt:'compute'})
add('power','Data center capacity','Data center capacity','Gigawatts across all data centers','C3',[101,102,103],
 'How fast is capacity growing?',
 'From 2023 to 2025, the US added 17 GW of data center capacity and China added 8 GW. That leaves room for more computing workloads, including AI.',
 'The International Energy Agency (IEA) includes all data centers, even those running conventional workloads. Actual electricity use depends on how much of that capacity operators use.',{scenario:'energy'})
add('energy','Electricity use','Data center electricity use','Terawatt-hours per year across all data centers','C3 C7',[105,106,107],
 'Is the gap in electricity use closing?',
 'From 2023 to 2025, annual electricity use rose by 70 TWh in the US and 33 TWh in China. In the IEA’s 2030 scenario, the gap grows in terawatt-hours even as the ratio between the two countries shrinks.',
 'The IEA applies the same definition to both countries and includes workloads unrelated to AI. China’s national estimate for computing centers covers a different set of facilities.',{scenario:'energy',source:'IEA'})
add('chips','Chip shipments','AI accelerator shipments','Millions of H100 equivalents since 2022','C1',[100],
 'How much new computing power has each country received?',
 'Even at the high end of the estimate for China, 4.2 million H100 equivalents, the US received about 4.7 times as much computing power.',
 'Epoch AI counts chips delivered from January 2022 through June 2026, including chips made in China for domestic use. Some of those chips may no longer be in service.')
add('private','Private investment','Private investment in AI','Billions of US dollars per year','A5 A7',[67],
 'How much do big deals change the picture?',
 'US companies raised more than 23 times as much private capital as Chinese companies in 2025. Across 2013–24, the ratio was about four to one. A few large deals can have an outsized effect on a single year.',
 'Stanford uses data from Quid. Coverage of government funds and companies’ internal investment is incomplete, so the figures capture only part of total AI spending.',{alt:'vc',source:'Stanford AI Index · Quid'})
add('vc','Venture capital','Venture funding for AI','Billions of US dollars per year','A6',[69],
 'Does the funding gap depend on the dataset?',
 'In Preqin’s data, US companies raised about 14 times as much venture capital as Chinese companies. Quid reports an even wider gap for its broader measure of private investment.',
 'The OECD uses Preqin data and assigns deals to the recipient’s country. AI companies raised $258.7 billion in venture capital worldwide that year. Some deals appear in both datasets, so adding them would double-count funding.',{alt:'private'})
add('funded','First funding rounds','Newly funded AI companies','Companies raising private capital for the first time','A5',[68],
 'How far does the gap extend beyond the biggest deals?',
 'For every AI company raising its first round in China, roughly 12 did so in the US. The gap persists even when each company counts equally.',
 'The Stanford AI Index uses Quid’s classification of AI companies. Each company counts once, regardless of the size of its first round.')
add('rd','R&D spending','Research and development spending','Billions of international dollars at purchasing power parity','A1 A2',range(28,34),
 'Has China caught up on R&D spending?',
 'Adjusted for local prices, China’s R&D spending rose from 78% of the US level in 2018 to 102% in 2024. At market exchange rates, China spent about half as much as the US.',
 'The figures cover R&D across all sectors at current prices. Purchasing power parity (PPP) accounts for differences in what money buys locally. With a lead of less than 2%, the conversion method can change which country comes out ahead.',{source:'NCSES · OECD',alt:'intensity'})
add('intensity','R&D share of GDP','R&D spending as a share of GDP','Research and development across all sectors','A1',range(35,41),
 'Which country devotes more of its economy to R&D?',
 'The two countries spend similar amounts after adjusting for purchasing power. As a share of GDP, US spending was still 0.75 percentage points higher in 2024.',
 'This measure combines public, private and other R&D spending as a share of GDP. It covers all fields of research. AI spending cannot be separated out.',{pct:true,decimal:2,alt:'rd'})
add('usage','Generative AI use','Generative AI use','Share of people ages 15–64','U2',[226],
 'Why do adoption estimates disagree?',
 'Microsoft estimates higher use in the US, although its data miss several popular Chinese services. An OECD survey asking a different group of people about use at work puts China ahead.',
 'Microsoft estimates that 18.8% of people ages 15–64 worldwide used generative AI in the second quarter of 2026. Usage figures alone tell us little about the economic impact.',{pct:true,alt:'work'})
add('work','AI at work','AI use at work','Estimated share of adults in the OECD survey','U1',[227],
 'Who reports using AI on the job?',
 'A larger share of respondents in China said they used AI at work. The Chinese panel was opt-in and showed substantial selection bias. The US panel used probability sampling.',
 'The survey covered 71,652 adults in 62 countries and counted use at any frequency. Values are approximate readings from the OECD chart. The sampling differences make it hard to rank entire economies with confidence.',{pct:true,alt:'usage',approx:true})
add('trial','Clinical trials','Clinical trials that mention AI','Trial records per year','L1',range(252,255),
 'Has China pulled ahead in clinical trials?',
 'China recorded eight more trials than the US in 2024. Across all four years, the US led 314 to 303. A mention of AI tells us nothing about whether patients benefited.',
 'The 2025 Stanford AI Index supplies all four years of data. A record qualifies if it mentions AI. The randomized trials chart uses a separate review.',{alt:'med'})
add('med','Randomized trials','Randomized trials of medical AI','Studies included in a review of medical AI','L2',[256],
 'How common are randomized trials in medical AI?',
 'Of 4,667 studies, only 113 were randomized trials. Just three trials separated the US and China, too small a gap to make a case for clinical superiority.',
 'The authors examined 218 systematic reviews. A trial can count toward both countries’ totals. The date refers to the review. The underlying studies span several years.',{alt:'trial',source:'npj Digital Medicine'})
add('robots','Robot installations','Industrial robot installations','New robots installed each year, in thousands','R2 R1',range(230,237),
 'How fast are new installations growing?',
 'China installed nearly four times as many robots as the US in 2018 and 9.2 times as many in 2025. The US still had more robots per worker.',
 'The International Federation of Robotics (IFR) rounds the series to the nearest thousand. The exact 2025 counts were 38,428 in the US and 354,226 in China. The figures include conventional industrial robots that use no modern AI models.',{source:'IFR · World Robotics',alt:'density',scenario:'robots'})
add('density','Robots per worker','Robot density','Robots in use per 10,000 manufacturing workers','R4 R6 R5',[247,248],
 'Who has more robots per worker?',
 'The US had 1.67 times as many robots per 10,000 manufacturing workers as China in 2025. South Korea was ahead of both, with 1,066 robots per 10,000 workers.',
 'The IFR changed how it counts manufacturing workers in China. The old figure of 470 robots per 10,000 workers in 2023 is incompatible with this series. On the revised basis, China’s density rose from 166 in 2024 to 193 in 2025.',{source:'IFR · World Robotics',alt:'robots',scenario:'robots'})
add('sectors','Robots by industry','Industrial robots by sector','New installations, in thousands','R2',[249,250,251],
 'Where is China’s lead widest?',
 'China installed about 33 times as many robots as the US in electronics, 5.8 times as many in automotive manufacturing and 1.6 times as many in food and beverages. The size of each industry affects demand.',
 'The IFR counts new installations by destination country. The totals say little about the size or complexity of the robots, how much they produce or how efficiently they operate.',{choices:true,first:0,names:['Electronics','Automotive','Food and beverages']})
add('output','Manufacturing','Knowledge-intensive manufacturing','Share of global value added','A3',range(49,55),
 'How has China’s manufacturing lead changed?',
 'China’s lead grew from 9.4 percentage points in 2018 to 10.8 in 2024. The gap peaked in 2021.',
 'The figures use the Knowledge and Technology Intensive Industries classification and current US dollars. They capture the size of the industrial base, including production that uses no AI.',{pct:true,alt:'services'})
add('services','Services','Knowledge-intensive services','Share of global value added','A3',range(42,48),
 'How large is the US lead in services?',
 'The US lead widened from 23.4 percentage points in 2018 to 32.4 in 2024. Software publishing stands out as one of the widest gaps.',
 'The figures cover all knowledge-intensive services in current US dollars. The US already specialized in these services before generative AI became widely available.',{pct:true,alt:'output'})
add('industry','Industry shares','Value added by industry','Share of global value added in each industry in 2024','A3',range(56,66),
 'Where did each country have a head start?',
 'The US has a large share of software publishing and IT services. China stands out in electrical equipment and machinery. The size of those industries helps explain how widely each country can deploy new technology.',
 'Shares are based on value added in current US dollars. The National Science Board’s industry categories can differ from those in the IFR robot data.',{choices:true,first:0,names:range(56,66).map(n=>raw[n][1]),pct:true})
