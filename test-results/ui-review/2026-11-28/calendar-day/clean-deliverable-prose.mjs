import fs from 'node:fs/promises';
import path from 'node:path';
const root=path.resolve('test-results/ui-review/2026-11-28/calendar-day');
const pairs={
 'over150ms':'over 150 ms','all3engines':'all three engines','all3actual':'all three actual','all3light':'all three light','all3':'all three ',
 'Calendar25':'Calendar date 25','WebKit14':'WebKit date 14','16px':'16 px','16 px date':'16 px date','criterion.':'criterion.',
 '4.5through':'4.5 through ','by the next sample2656.5':'by the next sample 2656.5','first6.0786':'first 6.0786','is6.0786':'is 6.0786',
 'at2596.2ms':'at 2596.2 ms','through2639.8ms':'through 2639.8 ms','next2656.5':'next 2656.5','frame64':'frame 64','frame65':'frame 65','frame20':'frame 20',
 'Playwright1.64.1':'Playwright 1.64.1','Chromium156.0.8078.4':'Chromium 156.0.8078.4','Firefox157.0':'Firefox 157.0','WebKit27.2':'WebKit 27.2','Node26.13.1':'Node 26.13.1','npm11.20.0':'npm 11.20.0',
 'fixed2024':'fixed 2024','Accessed2026':'Accessed 2026','recorded before judgment':'recorded before judgment','the4.5:1':'the 4.5:1','effects150ms':'effects 150 ms',
 'explicit submit/reset ignored':'explicit submit/reset ignored','known2':'known two','2knownfindings':'two known findings','2known':'two known ',
 'all6v1':'all six v1','v1normal':'v1 normal','v1framecounts':'v1 frame counts','v1all6complete':'all six v1 complete records','v1all6':'all six v1',
 'Firefoxlongv2':'Firefox long v2','Firefoxlong':'Firefox long ','Firefoxv2':'Firefox v2','v2reached360frames':'v2 reached 360 frames','all6complete':'all six complete',
 '360frames':'360 frames','360frame':'360 frame','360px':'360 px','336px':'336 px','320px':'320 px','280px':'280 px','400ms':'400 ms','150ms':'150 ms','25fps':'25 fps','100ms':'100 ms','0.5px':'0.5 px',
 '2knownfindings reproduce':'two known findings reproduce','25claim':'date 25 claim','25cell':'date 25 cell','wrongcolumn':'wrong column','wrongcrop':'wrong crop','samevideo':'same video','x24for':'x=24 for ',
 'No second full range/drag audit.':'No second full range/drag audit.','all3engines.':'all three engines.','light/dark/focus/forced-color':'light/dark/focus/forced-color',
 '40px':'40 px','42px':'42 px','48px':'48 px','1px':'1 px','2px':'2 px','48x48':'48 × 48','40x40':'40 × 40',
 '40pxborder':'40 px border','0violations':'zero violations','0clicks':'zero clicks','3ordinary':'three ordinary','1roving':'one roving ','veto15emits':'veto date 15 emits','validation16stays':'validation date 16 stays','skips16and':'skips date 16 and ','selects17':'selects date 17','start=end14has':'start=end date 14 has ',
 '40pxpromise':'40 px promise','40 pxpromise':'40 px promise','40pxgeometry':'40 px geometry','40 pxgeometry':'40 px geometry','40pxborder':'40 px border','40 pxborder':'40 px border','nominal48':'nominal 48','nominal40':'nominal 40',
 'schema':'schema','v2uses':'v2 uses ','Harnessv1imports':'Harness v1 imports','built slots/Range':'built slots/Range','nativeTemporal':'native Temporal','native26':'native 26',
 'Native Temporal':'Native Temporal','predeclared0.5':'predeclared 0.5','minSamples2':'minSamples 2','maxFrameGap100':'maxFrameGap 100','v4native':'v4 native ','encoded cadence40':'encoded cadence 40',
 'normal foreground/fill':'normal foreground/fill','rootrefs':'root refs','forcedcolors':'forced colors','calendarpaging':'calendar paging','Daytype':'Day type','publictypes':'public types',
 'before initialdiscovery':'before initial discovery','initialdiscovery':'initial discovery','slotveto':'slot veto','foreground/fill intermediate':'foreground/fill intermediate',
 'fullspatialrunPASS':'full spatial run PASS','long-run motion PASS':'long-run motion PASS','Nativecompletevideo':'Native complete video','unlimitedpaint':'unlimited paint','paintviolation':'paint violation','narrow geometry':'narrow geometry',
 'CD-F01mediumaccessibility':'CD-F01 medium accessibility','CD-F02lowAPI':'CD-F02 low API','RangeCalendar\'s directendpointintegration':'RangeCalendar\'s direct endpoint integration','sharedstyle':'shared style',
 'after a future fix remainsUNVERIFIED':'after a future fix remains UNVERIFIED','full-date name/current':'full-date name/current','normal foreground':'normal foreground','full exact continuous interval':'exact continuous interval',
 'bothdirections':'both directions','nativeframes':'native frames','CSSsource':'CSS source','real-clockrAF':'real-clock rAF','same paintcoupling':'same paint coupling','paintcoupling':'paint coupling',
 'Runtimebutton':'Runtime button','clickonly':'click only','fixture wiring':'fixture wiring','acceptedtype':'accepted type','typebutton':'type=button','narrowing acceptedtype':'narrowing accepted type','unsafe form submission':'unsafe form submission',
 'computedcontentbox':'computed content-box','diagnosticborderboxcontrol':'diagnostic border-box control','owner reset':'owner reset','ring/content-box':'ring/content-box','original evidence':'original evidence',
 'offscreeny850':'offscreen y=850','v2scrollIntoViewthenhittrue/focusretained':'v2 scrollIntoView then hit=true / focus retained','horizontaloverflow352':'horizontal overflow=352','explicit336':'explicit 336','rawfailure':'raw failure',
 'Early forced-color':'Early forced-color','previouspalette':'previous palette','foreground alreadychanges':'foreground already changes','systemcolors':'system colors','restingpalette':'resting palette','corrected fromactualDOMcoordinate':'corrected from actual DOM coordinates',
 'harnesswarning/pageerror':'harness warning/pageerror','productionhydrationerror':'production hydration error','nativeformcounts':'native form counts','refidentity':'ref identity','keyboardfocus':'keyboard focus','pointerhit':'pointer hit',
 'transientvisualfailure':'transient visual failure','developmentVite':'development Vite','videoencoding':'video encoding','Full rootpaging':'Full root paging','picker modechanges':'picker mode changes','overlay focusmanagement':'overlay focus management',
 'human baseline review':'human baseline review','mergeresolution':'merge resolution','note':'note','0.5 pxgeometry':'0.5 px geometry',
 'RSCroute':'RSC route','use-client':'use-client','surface calibration':'surface calibration','react-server/streaming':'react-server/streaming','Dayformtype':'Day form type','nativeDaytype':'native Day type',
 'newlabel':'new label','newvalue':'new value','API inconsistency':'API inconsistency','clock discrepancy':'clock discrepancy','all six v1normal':'all six v1 normal','hover/pressgeometry':'hover/press geometry','15/16':'15/16'
};
Object.assign(pairs,{
 'accessed2026':'accessed 2026','A1range':'A1 range','A2coupled':'A2 coupled','A3standalone':'A3 standalone','A4offscreen':'A4 offscreen',
 'native25 fps':'native 25 fps','Native25 fps':'Native 25 fps','existing150 ms':'existing 150 ms','Settled400 ms':'Settled 400 ms','settled400 ms':'settled 400 ms','mediaquery':'media query',
 'v3calendar':'v3 calendar','v3artifacts':'v3 artifacts','v4corrects':'v4 corrects','v4preserves':'v4 preserves','v4same':'v4 same','v3wrong':'v3 wrong','actualdate':'actual date','Standalone42':'Standalone 42','Calendar40':'Calendar 40',
 'Viewports1280':'Viewports 1280','light/dark,RTL':'light/dark, RTL','sandboxcurl':'sandbox curl','exit7':'exit 7','Targets48':'Targets 48','visual40':'visual 40','today42':'today 42','and1 px':'and 1 px',
 'at280':'at 280','and200%text':'and 200% text','onscreen36.58x48':'onscreen 36.58 × 48','overflows320':'overflows 320','emitszero':'emits zero','exactlythree':'exactly three','disabled0':'disabled 0',
 'semantics,one roving':'semantics, one roving','roving  tabstop':'roving tab stop','and  selects':'and selects','has40':'has 40','RTLlogical':'RTL logical','Arabicnames':'Arabic names','bothflags':'both flags',
 'All6v1':'All six v1','maxgaps18.30/28.30ms Chromium,18/15ms Firefox,29/31ms WebKit':'max gaps 18.30/28.30 ms Chromium, 18/15 ms Firefox, 29/31 ms WebKit',
 'v2is':'v2 is','pageerrors':'page errors','Production/calendars200':'Production /calendars 200','serverselectedtoday29equals':'server selected today 29 equals','hydratedHTML':'hydrated HTML','decorated20selects':'decorated 20 selects',
 'andtwo known':'and two known','axezero':'axe zero','otherOS':'other OS','tolerance0.5':'tolerance 0.5','counts50/50 Chromium,85/86 Firefox,47/48 WebKit':'counts 50/50 Chromium, 85/86 Firefox, 47/48 WebKit',
 'missingpairs':'missing pairs','Extendedv2records':'Extended v2 records','framecounts107/117,125/121,114/123':'frame counts 107/117, 125/121, 114/123','cadence 40ms':'cadence 40 ms',
 '37files':'37 files','one-dayRTL':'one-day RTL','and3compact':'and three compact','directions,3engines':'directions, three engines','25ratio1.0006at':'25 ratio 1.0006 at','below4.5':'below 4.5',
 '2639.8ms,next':'2639.8 ms, next','reducedfirst':'reduced first','effectivelyblank25at2.560s':'effectively blank 25 at 2.560 s','Severitymedium':'Severity medium','Severitylow':'Severity low',
 'selectedtoday42':'selected today 42','Computedcontentbox':'Computed content-box','adds2 px':'adds 2 px','Supportedslot':'Supported slot','meets40':'meets 40','standalone40':'standalone 40','remainsUNVERIFIED':'remains UNVERIFIED',
 'v1narrow hitfalse':'v1 narrow hit=false','352belongs':'352 belongs','not280':'not 280','v2truncated':'v2 truncated','at360':'at 360','records covers':'records cover','didnot':'did not','adate':'a date',
 'counts,selected':'counts, selected','hadzero':'had zero','within0.5':'within 0.5','disabled16 and selection17':'disabled 16 and selection 17','exactly1click':'exactly one click','viewport,280':'viewport, 280',
 'hit36.58x48':'hit 36.58 × 48',';200%day':' ; 200% day','inheritedRTL/Arabicfull-date':'inherited RTL/Arabic full-date','actualRTL20selection':'actual RTL date 20 selection','Next/calendars200':'Next /calendars 200',
 'serverselectedtoday29markup':'server selected today 29 markup','productionRSC route':'production RSC route','actualChromium':'actual Chromium','same2findings':'same two findings','CD-F01with':'CD-F01 with',
 'investigationissues':'investigation issues','finitepartaudit':'finite part audit','slots/dateinputs':'slots/date inputs','nativeDay type':'native Day type','semanticselection':'semantic selection','selection,slot':'selection, slot',
 'veto,root':'veto, root','refs,forced':'refs, forced','directCalendarDay':'direct CalendarDay','EndpointselectedCSS':'Endpoint selected CSS','CD-F01occurs':'CD-F01 occurs','Default360':'Default 360',
 'the3listed':'the three listed','the360':'the 360','reset;40':'reset; 40','composition;40':'composition; 40','v2 uses  immutable':'v2 uses an immutable','real start=end':'real start=end',
 'PASS scoped':'PASS','FAIL paint; PASS narrow geometry':'FAIL','FAIL form public type; PASS scoped overlay/scroll/theme smoke':'FAIL','FAIL form public type; PASS overlay/scroll/theme smoke':'FAIL','FAIL known findings; PASS engine prerequisite/activation scope':'FAIL'
});
function prose(s){for(const [a,b]of Object.entries(pairs)){s=s.replaceAll(a,b);}return s;}
let report=await fs.readFile(path.join(root,'report.md'),'utf8');report=prose(report).replace('PASS inside Calendar; UNVERIFIED standalone40 px promise','UNVERIFIED').replace('PASS SSR/hydration; UNVERIFIED dedicated RSCvalidation','UNVERIFIED');
await fs.writeFile(path.join(root,'report.md'),report);
function walk(value,key=''){
 if(typeof value==='string'){return ['url','evidence','imagesViewed','slug'].includes(key)||value.startsWith('test-results/')?value:prose(value);}
 if(Array.isArray(value)){return value.map(x=>walk(x,key));}
 if(value&&typeof value==='object'){return Object.fromEntries(Object.entries(value).map(([k,v])=>[k,walk(v,k)]));}
 return value;
}
for(const name of ['findings.json','summary.json']){const content=walk(JSON.parse(await fs.readFile(path.join(root,name))));await fs.writeFile(path.join(root,name),JSON.stringify(content,null,2));}
