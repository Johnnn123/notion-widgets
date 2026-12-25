// Dibujos y fases de las mascotas. Lo usan habitos.html y mascotas.html.
// Solo se dibuja la mitad izquierda: la derecha es su espejo.
// h: color del animal, d: el mismo más oscuro, w: marfil, s: arena, t: arena tostada, k: negro
// o: oro, b: oro oscuro (desde Héroe). 1 y 2: chispas que se turnan (solo el legendario)
const FASES = [['Huevo', 0], ['Grietas', 20], ['Cría', 50], ['Joven', 150], ['Aventurero', 225], ['Adulto', 300], ['Guerrero', 450], ['Maestro', 600], ['Élite', 700], ['Héroe', 800], ['Mítico', 900], ['Legendario', 1000]];
const MASCOTAS = {
  apuntes: { nombre: 'Apuntes, búho', dibujos: [
    ['....ww','...wss','..wshs','..ssss','.shssh','.sssss','shsshs','ssssss','sshssh','tsssss','.tshss','..tttt'],
    ['....ww','...wss','..wshs','.sssss','.sksks','skkkkk','shwwhh','shwkhh','shhhhs','sshhsh','tsssss','.ttsss','..tttt'],
    ['.h....','.hhhhh','.hwwhh','.hwkhs','.hwwhs','.hhhhh','shshsh','ssssss','ssssss','.sssss','..tttt'],
    ['..h...','..hh..','..hhhh','.hwwwh','.hwkwh','.hwwws','.hhhhs','.hhshh','.hhhsh','..hhhh','...hhh','...ss.'],
    ['..h....','..hh...','..hhhhh','.hhhhhh','.hwwwhh','.hwkwhh','.hwwwhs','.hhhhhs','.tttttt','dhhhhtt','dhhshht','ddhhshh','.dhhhhh','...ss..'],
    ['..h.....','..hh....','..hhhhhh','..hhhhhh','.hhwwwhh','.hwwwwwh','.hwwkkwh','.hwwkkws','.hhwwwhs','dhhhhhhs','ddhhshhh','ddhshhsh','ddhhshhs','.ddhhhhh','..dhhhhh','....ss..'],
    ['....h....w','....hh..ww','....hhttww','...hhttttt','...hkkkkkt','...hhwwwhs','...hwwwwwt','...hwwkkwt','..shwwkkwh','.sssswwwhs','tssstkkkkk','.tttksssss','.dddkswwwt','ddddkswwwt','ddd.kshhhh','dd...hhhhh','d.....ss..'],
    ['......w..w','......wwww','......tttt','....h.hhhh','....hhhhhh','h...hhhhhh','hh..hwwwhh','hhh.wwwwwh','dhhhwwkkwh','dhhhwwkkws','ddhhhwwwhs','ddhhhhhhhs','.ddhhhshhh','.dwdhshhsh','..dwhhshhs','...dhshhsh','....dhhshh','....dhhhhh','......ss..','......ss..'],
    ['.............','.............','.............','.............','.............','.ww..........','.wwh..h..w..w','.hhh..hh.wwww','..hhh.hhktttt','...hhhhhhkkkk','wwdhhhhhwwwwh','whhdhddwwkkwh','..hhddkwwkkwh','whdhdkkwwwwws','whhddkkhwwwws','.hhhdkkhhhhhh','..dddkkhhhhhh','.whhhhkhhhwww','.wwh...hhhhtw','.......hhshst','.......hhhhhh','........hhshs','........hhhhh','.........hhhh','.........sshh','.........ss..'],
    ['................','................','................','................','................','................','..w.............','.www............','..www...h...o..o','..wwhh..h..oo.oo','...hhhh.hh.ooooo','ww..hhh.hhkbbbbb','wwwdhhhhhhhkkkkk','.whhdhhhhhwwwwwh','..hhhdhddhwwwwwh','wwdhhddddwwwwkwh','wwhddhddkwwwkkwh','wwhhhdddkhwwwwoo','...hhhdkkhhwwwho','wwhddddkkhhhhhhh','wwhhhhddkhhhkkhh','...dddddkhhkookk','..wwhhhh.hhkwwoo','..www....hhkbbwo','.........hhkwwwo','..........hhkooo','..........hhhkkk','...........hwhwh','............hhhh','............oohh','............oo..'],
    ['...................','...................','...................','...................','...................','...oo..............','..oooo.............','...oww.............','...wwww............','....whh............','.....hhh..........o','ooo..hhhh....o..o.o','ooww..hhh.h..oo.ooo','.wwwh.hhhhhh.oooooo','..whhh.hhhhhkbwbbow','...hhhdhhhhhhkkkkkk','oo..hhhdddhhhwwwwhh','owwhdhhdddhhwwwwwwh','owwhhdhhdddwwwooowh','..hhhhdddddwwokwooh','owd.hhhddddwwokkooh','owwhddhdddkhwwooooo','owwhhhdddkhkwwwwwbo','...hhhhddkkhhhwwhhb','.owddddddkkhhhhhhhh','oowhhhhhddkhhhhhhhh','oowwhhddddkhhhkkkhh','...dddhhhh.hhkoookk','...oowhh...hhkowwoo','...oo......hhkobbwb','............hkowwwb','............hkobbwb','.............kooowb','..............kkooo','...............hkkk','..............ooo.h','..............ooo..'],
    ['......................','......................','............1.........','......oo..............','.....2ooo.............','......ooo............1','......oww.............','..oo...www......2.....','..ooo..whh............','.1ooww..hhh..........o','...www..hhh.........oo','....whh.hhhh...o..o..o','....hhhh.hhk...oo.oo.o','oo...hhhdhkh...oooooow','ooow..hhdhkhh..oboobow','.owwh.hhhdkhhh.bbbbbbb','2.whhh.hhdkhhhhk......','...hhhdhhdhkhhhhhhhhhh','....hhhdhhdkhhhhhhhhhh','oo...hhhdhddkhhwwwwwhh','owwhh.hhddddkhwwwoowwh','owwhhhdhhddddhwwoooowh','..hhhhhdhddddwwoowkooh','....hhhhdddddwwookkooh','owwhddhhhdddkhwwoooowh','owwhhhddhdddkkwwwoowoo','owwhhhhhdddkhkhwwwwwoo','.....hhhhddkkhhhhhhhbo','..wwhdddddddkhhhhhhhhb','ooowhhhhhhddkhhwhwhwhw','ooowhhhdddddkhhhhkkkhh','.....ddhhhh..hhhkoookk','....oowhh....hhhkowwoo','.1..ooo.......hwkobbwb','..............hhkowwwb','..............hhkobbwb','...............hkooowb','......2.........hkkooo','.................hhkkk','..................hhhh','..........1.....ooo...','................oko...'],
  ] },
  cuarentaydos: { nombre: '42, zorro', dibujos: [
    ['....ww','...wss','..wsss','..ssss','.ssssh','.hsshh','hhhhhh','hshhsh','ssshss','tsssss','.ttsss','..tttt'],
    ['....ww','...wss','..wsss','.sssss','.sksks','skkkkk','shhhhh','shkhhh','swwhhk','sswsws','hssssh','.ttsss','..tttt'],
    ['.h....','.hh...','.hshhh','.hhhhh','.hkhhh','.hhhhh','.wwhhk','..wwww','shshsh','ssssss','.sssss','..tttt'],
    ['.h....','.hh...','.hsh..','.hhhhh','.hhkhh','.hhhhh','.wwhhh','..wwwk','..hwww','..hhww','..hhhh','..hh..'],
    ['h......','hh.....','hsh....','hhhhhhh','hhhhhhh','hhhkhhh','hhhkhhh','wwhhhhh','.wwwhkk','..wwwwk','.tttttt','..hhhtt','..hhhwt','..hhhww','..dd.hh'],
    ['h.......','hh......','hhh.....','hshh..hh','hsshhhhh','hhhhhhhh','hhhhhhhh','hhkkhhhh','hhkkhhhh','wwhhhhhh','.wwwhhkk','..wwwwwk','...hwwww','..hhhwww','..hhhhww','..ddd.hh'],
    ['..h......w','..hh....ww','..hhh..sww','..hshhssss','..hsshssss','..hhtttttt','..hhhhhhhs','..hhkkhhhh','..hhkkhhhh','..wwhhhhhh','.sswwwhhkk','sssswwwwwk','tssskkwwww','.tttksssks','.dddksskss','ddddksssks','ddd..hhhhh','dd..ddd.hh'],
    ['....h...w.','....hh..ww','w...hsh.tt','ww..hsshhh','hw..hhhhhh','hhw.hhhhhh','hhw.hhhhhh','hhh.hkkhhh','dhhhhkkhhh','ddhhwwhhhh','wdhh.wwwhk','wwdhh.wwww','hwwdhhhwww','hhwdhhhwww','dhhddhhhww','.ddhdhhhww','..dddhhhhw','....dhhhhh','....dhh.hh','....ddd.dd'],
    ['............w','............w','...........ww','...........ww','....h......hk','....hh...wkkw','....hsh..wwww','....hssh.tttt','....hsshhkkkk','....hhhhhhhhh','....hhhhhhhhh','....hhhhhhhhh','....hhkkhhhhh','www.hhkkhhhhh','wwwkwwhhhhhhh','wwhkwwwwhhhhh','hhhhkwwwwwhkk','hhhhhkwwwwwwk','.hhhdkkkwwwwk','..hddkhhkkkkt','...ddkhhhhhkt','.....khhhhhhk','.....hhhhkhhh','.....hhhhkhhk','.....dhhhkhhk','.....wwwwkwwk'],
    ['...............w','...............w','..............ww','..............ww','.w............ww','ww...........hhk','www...h.....okko','wwww..hh...ookoo','wwwww.hsh..ooooo','wwwhh.hssh.bbbbb','whhhhkhsssh..kkk','hhhhhkhhsshhhhhh','.hhhhkhhhhhhhhhw','.hhhhkhhhhhhhhww','.hhhhkhkkhhhhhhw','..hhhkhhkkkhhhhh','..hhdkhhkkhhhhhh','...ddkwwhhhhhhhh','....dkwwwwhhhhhh','....ddkwwwwwhhkk','wwww.kdkwwwwwwkk','wwwhhhkkkkwwwwkk','wwhhhhhkhhkkkkoo','whhhhhkhhhhhhkbo','.hhhhhkhhhhhhhkk','..hhhdkhhhhhhhhh','...hhkhhhhhkhhhh','.....khhhhhkhhhk','......hdhhhkhhhk','.......wwwwkwwwk','.......wwwwkwwwk'],
    ['..................o','..................o','.................ww','....o............ww','....oo...........ww','....oo..........www','....www.........www','...wwww.........hhh','...wwwww........hhk','...wwwww........kko','...whhhhkh...o..oko','...hhhhhkhh..oo.ooo','...hhhhhkhoh.oooooo','...hhhhhkhookbwbbow','....hhhhkhoook..kkk','....hhhhkhhoohhhhhh','....hhhhkhhhhhhhhho','oo...hhhkhhhhhhhhoo','oww..hhdkhkkhhhhhho','wwwwwkddkhhkkkhhhhh','wwwhhhkdkhhkkhhhhhh','wwhhhhhkkwwhhhhhhhh','whhhhhhhkwwwwhhhhhh','.hhhhhhhdkwwwwwhhkk','.hhhhhhhddkwwwwwwkk','..hhhhhdddkkkwwwwkk','...hhhddddkhhkkkkoo','....kkkkddkhhhhhkoo','oowwhhhhkkhhhhhhkbb','owwwhhhhdkhhhhhhhkk','wwwhhhhhdkhhhhhhhhw','.wwhhhhhdkhhhhhhhhh','..hhhhhdkhhhhhkhhhh','...hhhhdkhhhhhkhhhk','.....hhdkhdhhhkhhhk','..........wwwwkwwwk','..........wwwwkwwwk'],
    ['.....................o','.............2.......o','........o........1...o','........oo..........ww','.......ooo..........ww','.......www.........www','.......wwww........www','......1wwww........wwk','.......wwww.....2..hko','.......wwwww.......koo','.......wwwhk...o..okko','...2...hhhkh...oo.ooko','oo.....hhhkhh..oooooow','ooo....hhhkhoh.oboobow','oow....hhhkhookbbbbbbb','wwww...hhhkhoook..kkkk','wwwww..hhhkhoooohhhhhh','.wwwww.hhhkhhooohhhhho','1wwwhhh.hhkhhhhhhhhhoo','.whhhhhhkhkhhhhhhhhooo','.hhhhhhhkdkhkkhhhhhhoo','..hhhhhhhkkhhkkkhhhhho','..hhhhhhhhkhhkookhhhhh','...hhhhhhhkwwhkkhhhhhh','ow.khhhhhdkwwwwhhhhhhh','wwwwkkhddddkwwwwwwhhkk','wwwwhhkdddddkwwwwwwwkk','wwwhhhhkkddddkwwwwwwwk','wwhhhhhhhkdddkkkwwwwkk','.hhhhhhhhdkddkhhkkkkoo','.hhhhhhhdddkkhhhhhhkoo','..kkhhhhddddkhhhhhhkob','..wwkkkkkddkhhhhhhhkbb','oowwwhhhhkkkhhhhhhhhkk','owwwhhhhhddkhhhhhhhhhh','.wwwhhhhhdkhhhhhhkhhhh','1.wwhhhhhdkhhhhhhkhhhh','...hhhhhddkhhhhhhkhhhk','....hhhhddkhdhhhhkhhhk','.......hddkhddhhhkhhhk','.....2......wwwwwkwwwk','............wwwwwkwwwk'],
  ] },
  gym: { nombre: 'Gym, oso', dibujos: [
    ['....ww','...wss','..wsss','..sshs','.ssshs','.shsss','sshshh','ssshhh','ssshhh','tsssss','.ttsss','..tttt'],
    ['....ww','...wss','..wshs','.sshss','.sksks','skkkkk','shhhhh','shkhhs','shhhsk','sshshs','tsssss','.ttsss','..tttt'],
    ['hhh...','hsshhh','.hhhhh','.hkhhh','.hhhhs','.hhhsk','.hhhhs','shshsh','ssssss','.sssss','..tttt'],
    ['.hh...','hssh..','hhhhhh','.hhhhh','.hhkhh','.hhhhs','.hhhsk','.hhhhs','..hhhh','.hhhhh','.hhhhh','.hhh..'],
    ['.hh....','hssh...','hhhhhhh','.hhhhhh','.wwwwww','.hhkhhh','.hhkhss','.hhhhsk','..hhhss','.hhhhhh','hhhhsss','hhhhsss','.hhhhhh','.hhh...'],
    ['.hhh....','hhshh...','hsshhhhh','.hhhhhhh','.hhhhhhh','.hhkkhhh','.hhkkhss','.hhhhsss','.hhhhskk','..hhhsss','.hhhhhhh','hhhhssss','hhhsssss','ddhsssss','dhhhssss','.hhhh...'],
    ['.........w','...hhh..ww','..hhshhsww','..hsssssss','...hssssss','...htttttt','...hhhhhhh','...hhkkhhh','...hhkkhss','.sshhhhssk','sssshhhsss','tssskkkkkk','.tttksssss','.hhhkskkss','.hhhkskkkk','.hhhkskkss','.sskhhhhhh','...hhhh...'],
    ['......w..w','......wwww','..hhh.tttt','.hhshhhhhh','.hsshhhhhh','..hhhhhhhh','..hhhhhhhh','..hhhkkhhh','..hhhkkhss','..hhhhhsss','..hhhhhskk','...hhhhsss','.wwwwwwwww','wwhhhhhhhh','dhhhhsssss','dhhhsssssw','dhhhssswww','ddhhssssww','ddhhhssswh','.dhhhhh...','.hhhhhh...'],
    ['.............','.............','.............','.............','.........w..w','......hhkwwww','..hhh.hsktttt','..hhhkhkhkkkk','..hhhh.khhhhh','..hhhh.hkkhhh','..hhh..hkkhhh','.hhhh..hhhhss','.hhhh..hhhssk','.hhhh...hhsss','.hhhhhhkhhsss','hhhhhhhkkkhhs','hhhhhhkhhhkkk','.hhhhkhhhssss','....hkhhhssss','......hhhssss','......kkkkkkk','.....ttttttww','.....tttttwww','.....ttttttww','.......hhhhkk','.......hhhhkk'],
    ['................','................','................','................','................','............o..o','...........oo.oo','.........hkooooo','........hskbbbbb','........hskkkkkk','........hkhhhhhh','.........hhhhhhh','.........hhkkhhh','.........hhkkhhh','.........hhhhhss','.........hhhhskk','...tt.....hhhskk','.sstt.....hhhsss','.sstt.......hhkk','.sstt...hhhkkkkk','wssttwwwhhhwwwww','wssttwwwhhhwwwww','.sstt...hhhkkkkk','.sstt...hhhhhhhh','.sstt...kkkkkkkk','...tt..ttttttooo','.......tttttoowo','.......ttttttooo','.........hhhhhkk','.........hhhhhkk','.........hhhhhkk'],
    ['....oo.............','..ttko.............','..ttko.............','..ttko.............','skttkokkhksssssssss','skttkokhhhkssssssss','..ttko.hhhh........','..ttko.hhhh........','..ttko.hhhh.......o','....oo.hhhh..o..o.o','.......hhhkhkoo.ooo','.......hhkhhkoooooo','.......hhkhskbwbbow','.......hhkhhkkkkkkk','.......hhhkkhhhhhhh','.......hhhhkhhhhhhh','........hhkhhhkohhh','........hhkhhhkkhhh','........hhkhhhhhhss','........hhkhhhhhsss','........hhhkhhhsskk','........hhhkhhhsskk','........hkkkkhhhsss','........ktttkkkhhkk','........tttttkhkkkk','........tttttkhssss','........tttttksssss','..........kkkhsssss','..........hhhhsssss','..........hhhhsssss','..........kkkkkkkkk','.........bbbbbbbooo','.........oooooooowo','.........ooooooowww','.........bbbbbbbowo','...........hhhhhhkk','...........hhhhhhkk'],
    ['....bboo..............','....bboo....2.........','..ookboo.........1....','..ookboo..............','..ookboo..............','skookbookhhhksssssssss','skookbokhhhhksssssssss','..ookbokhhhhh.........','..ookbokhhhhh........o','..ookbokhhhhh.......oo','....bbokhhhhh..o..o..o','....bbokhhhhh..oo.oo.o','........hhhhkhkoooooow','.........hhkhhkoboobow','.........hhkhskbbbbbbb','....1....hhkhhkkkkkkkk','.........hhhkhkhhhhhhh','.........hhhhkhhhhhhhh','.........hhhkhhhhhhhhh','.2.......hhhkhhhkohhhh','.........hhhkhhhkkhhhh','......2..hhhkhhhhhhsss','.........hhhkhhhhhsskk','..........hhhkhhhhsskk','..........hhhhkhhhsssk','..........kkkkkhhhskkk','...1......ooookkkhhsss','.........ooooookhkkhhh','.........ooooookhhhkkk','.........bbbbbbkhhhsss','.........kbbbbkhhsssss','2........dkkkkhhssssss','........dddkhhhhssssss','........dddkhhhhsssskk','.......dddkkkkkkkkkkwo','.......ddkbbbbbbbooooo','..1...dddkoooooooooowo','......dddkooooooooowww','.....ddddkoooooooooowo','.....ddddkbbbbbbbooooo','....ooooookkkhhhhhhhkk','....ooooooooosssssshkk'],
  ] },
};
const NS_SVG = 'http://www.w3.org/2000/svg';
const TINTA = { w: '#FAE7BC', s: '#D3C9AF', t: '#91877B', k: '#0B0908', o: '#d6ac4c', b: '#80622a', 1: '#d6ac4c', 2: '#FAE7BC' };
const medidas = (id, fase) => ({ an: MASCOTAS[id].dibujos[fase][0].length * 2, al: MASCOTAS[id].dibujos[fase].length });
// El animal como <g>, con la esquina en (x, y) y píxeles de lado t
function pixeles(id, fase, x = 0, y = 0, t = 1) {
  const g = document.createElementNS(NS_SVG, 'g');
  g.setAttribute('shape-rendering', 'crispEdges');
  MASCOTAS[id].dibujos[fase].forEach((mitad, j) => {
    const f = mitad + [...mitad].reverse().join('');
    for (let i = 0, n; i < f.length; i += n) {
      for (n = 1; f[i + n] === f[i]; n++);
      if (f[i] === '.') continue;
      const r = document.createElementNS(NS_SVG, 'rect');
      const fill = f[i] === 'h' ? `var(--${id})` : f[i] === 'd' ? `color-mix(in oklab, var(--${id}) 55%, #0B0908)` : TINTA[f[i]];
      for (const [k, v] of Object.entries({ x: x + i * t, y: y + j * t, width: n * t, height: t, fill })) r.setAttribute(k, v);
      if (f[i] === '1' || f[i] === '2') r.setAttribute('class', 'chispa' + f[i]);
      g.append(r);
    }
  });
  return g;
}
function figura(id, fase, lado) {
  const { an, al } = medidas(id, fase), s = document.createElementNS(NS_SVG, 'svg');
  s.setAttribute('viewBox', `0 0 ${an} ${al}`);
  if (lado) s.setAttribute('width', an * lado);
  s.setAttribute('role', 'img'); s.setAttribute('aria-label', `${MASCOTAS[id].nombre}, ${FASES[fase][0]}`);
  s.append(pixeles(id, fase));
  return s;
}
