const webProjects = [
 {id:'latte-fuengirola',name:'Latte Fuengirola',category:'Cafetería',url:'https://lattefuengirola.vercel.app/'},
 {id:'plaza-luminosa',name:'La Plaza · Luminosa',category:'Bar y restaurante',url:'https://barlaplaza-luminosa.vercel.app/'},
 {id:'plaza',name:'La Plaza',category:'Bar y restaurante',url:'https://barlaplaza.vercel.app/'},
 {id:'despensa',name:'La Despensa del Aceite',category:'Restaurante',url:'https://ladespensadelaceite.vercel.app/'},
 {id:'patio',name:'Patio El Cordobés',category:'Cocina mediterránea',url:'https://patiocordobes.vercel.app/'},
 {id:'rey-mono',name:'Rey Mono',category:'Asian food & coffee',url:'https://rey-mono.vercel.app/'},
 {id:'carihuela',name:'La Carihuela Chica',category:'Restaurante',url:'https://lacarihuelachica.vercel.app/'},
 {id:'gomez-luna',name:'Gómez Luna Abogados',category:'Despacho de abogados',url:'https://gomez-luna-abogados.vercel.app/'},
 {id:'mister-noodles',name:'Mister Noodles',category:'Restauración',url:'https://misternoodles.com'},
 {id:'hoyo19',name:'Hoyo 19',category:'Restaurante',url:'https://hoyo19-orcin.vercel.app/'},
 {id:'glamour',name:'Glamour Peluqueras',category:'Peluquería',url:'https://github-release-eta.vercel.app/'}
].map(project=>({...project,image:`assets/projects/${project.id}.jpg`}));
// Unavailable at capture time: Vercel returns 404 DEPLOYMENT_NOT_FOUND.
const pendingWebProjects = [{name:'La Corte Italiana',url:'https://lacorteitaliana.vercel.app/',status:'DEPLOYMENT_NOT_FOUND'}];
