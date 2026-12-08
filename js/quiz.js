// Întrebări grilă: c = curs, q = întrebare, code = cod opțional, o = opțiuni, a = indexul răspunsului corect, e = explicație
window.QUIZ = [
// ---------- Curs 2 ----------
{c:"c2", q:"Ce valoare are variabila var după executarea codului?", code:`int var = 1;
int &ref = var;
ref = 3;
var = var + ref;`, o:["3","4","6","1"], a:2, e:"ref este sinonim pentru var. După ref = 3, var = 3; apoi var = 3 + 3 = 6."},
{c:"c2", q:"Cum se eliberează corect memoria alocată cu p = new int[100]?", o:["delete p;","delete[] p;","free p;","delete *p;"], a:1, e:"Pentru tablouri alocate cu new[] se folosește delete[]. (Slide-ul folosește forma veche delete [n] p.)"},
{c:"c2", q:"Ce face instrucțiunea int *p = new int(100); ?", o:["Alocă un tablou de 100 de întregi","Alocă un întreg și îl inițializează cu 100","Alocă 100 de octeți","Este o eroare de sintaxă"], a:1, e:"Parantezele rotunde înseamnă inițializare (varianta 3); parantezele pătrate ar însemna tablou."},
{c:"c2", q:"Supraîncărcarea funcțiilor în C++ presupune funcții cu același nume care diferă prin:", o:["doar tipul returnat","numărul și/sau tipul parametrilor","doar numele parametrilor","modificatorul de acces"], a:1, e:"Funcțiile supraîncărcate trebuie să difere prin numărul și/sau tipul parametrilor. Tipul returnat singur nu este suficient."},
{c:"c2", q:"În interiorul unei funcții există variabila locală x, care ascunde variabila globală x. Cum accesezi variabila globală?", o:["this->x","global.x","::x","extern x"], a:2, e:"Operatorul de rezoluție :: fără nume de clasă în față se referă la domeniul global."},
{c:"c2", q:"Un Tip Abstract de Date (TAD) este format din:", o:["reprezentare + operații","clasă + obiect","atribute + constructori","struct + typedef"], a:0, e:"TAD = reprezentarea datelor + operațiile specifice acestora."},
{c:"c2", q:"Care este principalul dezavantaj al unui TAD implementat cu struct?", o:["Nu poate conține funcții","Datele nu sunt protejate – pot fi modificate de orice funcție","Nu poate fi folosit cu pointeri","Ocupă mai multă memorie"], a:1, e:"În struct membrii sunt implicit publici, deci legătura dintre date și operații e doar formală: datele sunt deprotejate."},
{c:"c2", q:"Ce se întâmplă la compilarea codului?", code:`class Complex {
    int Re, Im;
public:
    void afisare();
};
Complex z;
z.Re = 0;`, o:["Compilează, Re devine 0","Eroare: Re este private","Eroare: lipsește constructorul","Avertisment, dar compilează"], a:1, e:"În class membrii sunt implicit private; ei pot fi accesați doar prin funcțiile membre."},
{c:"c2", q:"Programarea prin abstractizarea datelor este același lucru cu POO?", o:["Da, sunt sinonime","Nu – abstractizarea datelor nu oferă protecție (cu struct) și nu permite ierarhii între TAD-uri","Da, dacă se folosește class","Nu, pentru că POO nu folosește TAD-uri"], a:1, e:"POO adaugă protecția datelor și ierarhiile de clase corelate prin moștenire."},
{c:"c2", q:"Funcțiile definite direct în corpul unei clase sunt implicit:", o:["statice","virtuale","inline","friend"], a:2, e:"Metodele definite în corpul clasei sunt implicit inline, de aceea ar trebui să fie scurte."},

// ---------- Curs 3 ----------
{c:"c3", q:"Care este modul de protecție implicit al membrilor unei clase (class)?", o:["public","protected","private","depinde de compilator"], a:2, e:"În class membrii sunt implicit private (în struct sunt implicit public)."},
{c:"c3", q:"Membrii protected sunt accesibili:", o:["de oriunde","doar în clasa proprie","în clasa proprie și în clasele derivate","doar în funcțiile friend"], a:2, e:"protected = inaccesibil din exterior, dar accesibil în clasele derivate."},
{c:"c3", q:"Care declarație de dată membră este INCORECTĂ în clasa Nod?", o:["Nod *urm;","Nod &ref;","Nod ob;","int info;"], a:2, e:"O dată membră nu poate fi de tipul clasei în care se declară (tip incomplet), dar poate fi pointer sau referință la ea."},
{c:"c3", q:"Metodele care NU modifică starea obiectului se numesc:", o:["modificatori","selectori","constructori","destructori"], a:1, e:"Selectorii nu modifică starea; modificatorii o alterează."},
{c:"c3", q:"La instanțierea mai multor obiecte ale aceleiași clase:", o:["și datele, și funcțiile membre se copiază pentru fiecare obiect","datele membre (nestatice) se alocă distinct, funcțiile membre există într-un singur exemplar","datele sunt comune, funcțiile se copiază","totul este comun"], a:1, e:"Fiecare obiect are propriile atribute (excepție: cele statice); codul metodelor există într-un singur exemplar."},
{c:"c3", q:"Care este declarația implicită a pointerului this într-o metodă a clasei Complex?", o:["Complex *this;","const Complex *this;","Complex *const this;","Complex &this;"], a:2, e:"this este un pointer constant (nu poate fi modificat) spre obiectul curent: Complex *const this."},
{c:"c3", q:"În ce funcții NU este disponibil pointerul this?", o:["în constructori","în funcțiile membre statice","în funcțiile const","în destructori"], a:1, e:"Funcțiile statice sunt apelate pentru clasă, nu pentru un obiect, deci nu au this."},
{c:"c3", q:"La apelul pz->f(), unde pz este un pointer la obiect, this are valoarea:", o:["&pz","pz","*pz","NULL"], a:1, e:"Pentru Obiect.f() this = &Obiect; pentru PObiect->f() this = PObiect."},
{c:"c3", q:"Ce valoare implicită au datele membre neinițializate ale unui obiect LOCAL?", o:["0","nedefinită","1","NULL"], a:1, e:"Obiectele cu durată statică au implicit 0; cele locale și dinamice au valori nedefinite."},
{c:"c3", q:"Ce se întâmplă la compilare?", code:`class Complex {
    float Re, Im;
public:
    Complex(float a, float b) { Re = a; Im = b; }
};
Complex c;`, o:["Compilează, c este neinițializat","Eroare: nu există constructor fără parametri","Compilează, c = 0 + 0i","Eroare: lipsește destructorul"], a:1, e:"Dacă programatorul definește un constructor cu parametri, compilatorul nu mai generează constructorul implicit."},
{c:"c3", q:"Care afirmație despre constructori este FALSĂ?", o:["Au același nume cu clasa","Nu au tip returnat","Se moștenesc în clasele derivate","O clasă poate avea mai mulți constructori"], a:2, e:"Constructorii NU se moștenesc."},
{c:"c3", q:"De ce este ambiguu codul?", code:`class Complex {
public:
    Complex();
    Complex(float a = 0, float b = 0);
};
Complex z;`, o:["Lipsește destructorul","Ambii constructori pot fi apelați fără argumente","Parametrii impliciți nu sunt permiși în constructori","Nu este ambiguu"], a:1, e:"Un constructor cu toți parametrii impliciți poate fi apelat fără argumente, la fel ca cel implicit → ambiguitate."},
{c:"c3", q:"Ce număr complex creează Complex z(1); pentru constructorul Complex(float a, float b = 0)?", o:["0 + 1i","1 + 0i","1 + 1i","Eroare"], a:1, e:"b ia valoarea implicită 0, deci z = 1 + 0i."},
{c:"c3", q:"Un constructor al clasei X poate primi ca parametru:", o:["un obiect X prin valoare","doar tipuri predefinite","un pointer sau o referință la X","nimic – constructorii nu au parametri"], a:2, e:"Constructorii nu pot primi instanțe ale propriei clase prin valoare, ci doar pointeri sau referințe."},

// ---------- Curs 4 ----------
{c:"c4", q:"Care este antetul corect al constructorului de copiere?", o:["NumeClasa(NumeClasa ob)","NumeClasa(const NumeClasa &ref)","NumeClasa& copy(NumeClasa)","void NumeClasa(const NumeClasa*)"], a:1, e:"NumeClasa(const NumeClasa &ref): referință (evită recursivitatea infinită) și const (nu modifică sursa)."},
{c:"c4", q:"Care instrucțiune NU apelează constructorul de copiere (a și b sunt deja create pentru ultima variantă)?", o:["Complex b = a;","Complex b(a);","f(a); // f(Complex x)","b = a;"], a:3, e:"b = a între obiecte deja existente este o atribuire → operatorul =, nu constructorul de copiere."},
{c:"c4", q:"Care este problema constructorului de copiere generat implicit pentru o clasă cu atribut char *nume?", o:["Nu copiază deloc atributele","Copiază doar adresa (copiere superficială) → ambele obiecte indică aceeași zonă","Copiază de două ori șirul","Nu poate fi generat pentru pointeri"], a:1, e:"Copierea bit cu bit duplică adresa, nu datele. La distrugere zona se eliberează de 2 ori."},
{c:"c4", q:"Ce trebuie să facă un constructor de copiere corect pentru un atribut pointer spre date dinamice?", o:["să copieze adresa","să aloce memorie nouă și să copieze valorile","să seteze pointerul pe NULL","să apeleze destructorul sursei"], a:1, e:"Copierea adâncă: new char[strlen(p.nume)+1] urmat de strcpy."},
{c:"c4", q:"Câți destructori poate avea o clasă?", o:["oricâți (supraîncărcare)","unul singur","doi: implicit și explicit","niciunul, dacă are constructori"], a:1, e:"Fiecare clasă are un singur destructor (fără parametri); dacă lipsește, îl generează compilatorul."},
{c:"c4", q:"Obiectele create cu new:", o:["se distrug automat la sfârșitul blocului","se distrug automat la ieșirea din main","trebuie distruse explicit cu delete","nu au destructor"], a:2, e:"Obiectele dinamice nu se distrug automat; programatorul folosește delete."},
{c:"c4", q:"Ce exprimă declarația const char *p = \"malina\"; ?", o:["pointer constant spre char","pointer spre dată constantă","pointer constant spre dată constantă","referință constantă"], a:1, e:"const înaintea tipului: datele nu pot fi modificate (*p = 'M' e eroare), dar p poate primi altă adresă."},
{c:"c4", q:"Pentru char * const psir = buf; care instrucțiune dă EROARE?", o:["*psir = 'M';","psir[1] = 'A';","psir = alt;","*(psir+1) = 'A';"], a:2, e:"psir este pointer constant: adresa nu se poate schimba, dar datele indicate pot fi modificate."},
{c:"c4", q:"Cum se inițializează o dată membră const?", o:["prin atribuire în corpul constructorului","în afara clasei, ca datele statice","prin lista de inițializare a constructorului","nu se poate inițializa"], a:2, e:"Ex.: Cuvant(int d) : dim(d) {} – în corpul constructorului ar fi deja o atribuire, interzisă pentru const."},
{c:"c4", q:"O dată membră const (ex. CNP) înseamnă că:", o:["are aceeași valoare pentru toate obiectele","este constantă pe durata vieții fiecărui obiect, dar poate diferi de la un obiect la altul","este statică","este publică"], a:1, e:"Pentru o valoare comună tuturor obiectelor se folosește static, nu const."},
{c:"c4", q:"Ce înseamnă declarația int getRe() const; într-o clasă?", o:["funcția returnează un int constant","funcția nu modifică obiectul și poate fi apelată pe obiecte const","funcția este statică","funcția nu poate fi redefinită"], a:1, e:"const după lista de parametri marchează o funcție membră constantă. const în fața antetului ar însemna valoare returnată constantă."},
{c:"c4", q:"Pe un obiect declarat const Complex z(1,1); se pot apela:", o:["toate metodele","doar metodele const (plus constructorii și destructorul)","doar metodele statice","nicio metodă"], a:1, e:"Metodele ne-const pot altera starea, deci nu sunt permise pe obiecte constante; excepție: constructorii și destructorul."},

// ---------- Curs 5 ----------
{c:"c5", q:"O dată membră statică:", o:["există câte una pentru fiecare obiect","există într-un singur exemplar, comun tuturor obiectelor","nu poate fi modificată","este automat publică"], a:1, e:"Datele statice sunt partajate de toate instanțele clasei."},
{c:"c5", q:"Unde se definește (inițializează) o dată membră statică?", o:["în constructor","în corpul clasei, la declarare","în afara clasei: int Clasa::x = 0;","în main"], a:2, e:"Se declară în clasă și se definesc în afara ei, o singură dată."},
{c:"c5", q:"O funcție membră statică poate accesa:", o:["toate datele membre","doar datele statice și apela doar funcții statice","doar datele publice","doar datele nestatice"], a:1, e:"Nu are pointerul this, deci nu are acces la atributele unui obiect anume."},
{c:"c5", q:"Care este forma de apel 'stand-alone' a funcției statice f din clasa Specie?", o:["Specie.f()","Specie->f()","Specie::f()","f(Specie)"], a:2, e:"NumeClasa::NumeFunctie() – fără a fi nevoie de un obiect."},
{c:"c5", q:"Câte obiecte au fost create după rularea codului? (valoarea nrMembri)", code:`class Familie {
    static int nrMembri;
public:
    Familie() { nrMembri++; }
};
int Familie::nrMembri = 0;
Familie m1, m2, m3;`, o:["0","1","3","Eroare de compilare"], a:2, e:"Constructorul crește contorul partajat la fiecare instanțiere: 3."},
{c:"c5", q:"Dacă A este clasă prietenă lui B, iar B este prietenă lui C, atunci:", o:["A este prietenă lui C","C este prietenă lui A","B este prietenă lui A","nimic din cele de mai sus nu rezultă"], a:3, e:"Prietenia nu este nici simetrică (reflexivă, în terminologia cursului), nici tranzitivă și nici nu se moștenește."},
{c:"c5", q:"O funcție friend a unei clase este:", o:["o funcție membră a clasei","o funcție nemembră care are acces la membrii privați ai clasei","o funcție statică","o funcție virtuală"], a:1, e:"Funcția friend nu este membră, dar primește acces la datele private/protected."},
{c:"c5", q:"Câți parametri are funcția MEMBRĂ prin care se supraîncarcă un operator binar?", o:["0","1","2","3"], a:1, e:"Aritatea − 1: primul operand este obiectul curent (this)."},
{c:"c5", q:"Câți parametri are funcția GLOBALĂ (friend) prin care se supraîncarcă un operator binar?", o:["0","1","2","depinde"], a:2, e:"Numărul de parametri este egal cu aritatea operatorului."},
{c:"c5", q:"Pentru ca expresia x + z (x float, z Complex) să fie validă, operator+ trebuie definit:", o:["ca funcție membră a clasei Complex","ca funcție globală (friend)","ca funcție statică","nu este posibil"], a:1, e:"Ca membru, primul operand ar trebui să fie obiectul Complex; x.operator+(z) e imposibil pentru float."},
{c:"c5", q:"Care operator NU poate fi supraîncărcat?", o:["[]","()","::","="], a:2, e:"Nu pot fi supraîncărcați: . (punct), :: și ?:."},
{c:"c5", q:"Operatorul = se poate supraîncărca:", o:["doar prin funcții membre nestatice","doar prin funcții friend","prin funcții statice","nu se poate supraîncărca"], a:0, e:"Regula din curs: operatorul = se supraîncarcă doar prin funcții membre nestatice."},
{c:"c5", q:"De ce operatorul = supraîncărcat returnează o referință la obiectul curent (*this)?", o:["pentru a permite atribuiri multiple a = b = c și a evita o copie","pentru că e obligatoriu să returneze void","pentru a elibera memoria","pentru a apela destructorul"], a:0, e:"Returnarea referinței permite înlănțuirea și este eficientă (nu se creează copie)."},
{c:"c5", q:"De ce se verifică if (this != &sursa) în operator=?", o:["pentru a evita auto-atribuirea, care ar șterge datele înainte de copiere","pentru a verifica dacă sursa e NULL","pentru a apela constructorul de copiere","este doar o convenție, fără efect"], a:0, e:"La a = a, delete[] psir ar distruge chiar datele care urmează să fie copiate."},
{c:"c5", q:"De ce operator[] returnează tip& (referință)?", o:["pentru viteză","pentru ca obiect[i] să poată apărea în stânga atribuirii (lvalue)","pentru că așa cere compilatorul","pentru a evita excepțiile"], a:1, e:"Fără referință, a[3] = 2.5 nu ar fi posibil."},
{c:"c5", q:"Ce apelează instrucțiunea Cuvant cuv2 = cuv; ?", o:["operatorul =","constructorul de copiere","destructorul","constructorul implicit și apoi operatorul ="], a:1, e:"Este o inițializare la declarare → constructorul de copiere."},

// ---------- Curs 6 ----------
{c:"c6", q:"Ce returnează funcția operator-> supraîncărcată?", o:["o referință la obiect","un pointer la clasă","void","un int"], a:1, e:"Antet: clasa* operator->(); de obicei return this (sau pointerul încapsulat)."},
{c:"c6", q:"Obiectele care au operatorul -> supraîncărcat se mai numesc:", o:["obiecte constante","smart pointers","clase abstracte","functori statici"], a:1, e:"Simulează sintactic pointerii și asigură un management 'inteligent' al memoriei."},
{c:"c6", q:"Cum se distinge postincrementarea de preincrementare la supraîncărcare?", o:["postincrementarea se declară static","postincrementarea are un parametru convențional de tip int","preincrementarea returnează void","nu se pot supraîncărca ambele"], a:1, e:"operator++() = pre; operator++(int) = post. Parametrul int are doar rol de marcaj."},
{c:"c6", q:"Ce valori au c și c2 după execuție?", code:`Ceas c(1200), c2(0);
c2 = c++;   // postincrementare corect implementată`, o:["c = 1201, c2 = 1201","c = 1201, c2 = 1200","c = 1200, c2 = 1201","c = 1200, c2 = 1200"], a:1, e:"Postincrementarea returnează copia salvată înainte de incrementare."},
{c:"c6", q:"Operatorul () supraîncărcat este folosit preponderent pentru:", o:["conversii","accesul la elementele unei matrice","alocarea memoriei","compararea obiectelor"], a:1, e:"Ex.: A(2,3) = 4; – poate avea oricâți parametri, de orice tip."},
{c:"c6", q:"De câte ori se apelează constructorul implicit la NumeClasa *p = new NumeClasa[5]; ?", o:["o dată","de 5 ori","niciodată","de 6 ori"], a:1, e:"Pentru un tablou de N obiecte, constructorul implicit se apelează de N ori."},
{c:"c6", q:"Supraîncărcarea operatorului new într-o clasă se face prin funcții:", o:["virtuale","statice","friend","const"], a:1, e:"Antet: void* operator new(size_t lungime) – funcție statică a clasei."},
{c:"c6", q:"Ce semnifică ::new NumeClasa ?", o:["new supraîncărcat al clasei","operatorul new global, standard","new pentru tablouri","eroare de sintaxă"], a:1, e:"Operatorul de rezoluție fără clasă selectează versiunea globală."},
{c:"c6", q:"Ce se poate modifica prin supraîncărcarea new/delete?", o:["faptul că se apelează constructorii","doar mecanismul de alocare/dealocare a memoriei","tipul returnat de new","sintaxa operatorului"], a:1, e:"Comportamentul operatorilor (inclusiv apelul constructorilor/destructorului) rămâne; se schimbă doar modul de alocare."},
{c:"c6", q:"Care este parametrul lui operator new și cine îi stabilește valoarea?", o:["int n, programatorul","size_t lungime, calculat automat de compilator","void *p, sistemul de operare","nu are parametri"], a:1, e:"lungime = numărul de octeți, calculat automat; size_t nu se poate înlocui cu unsigned în antet."},

// ---------- Curs 7 ----------
{c:"c7", q:"În expresia a + n (double a, int n), ce conversie implicită are loc?", o:["a se convertește la int","n se convertește la double","nicio conversie","eroare de compilare"], a:1, e:"Operandul de tip inferior se convertește la tipul superior."},
{c:"c7", q:"Care este excepția de la regula 'inferior → superior' la conversiile implicite?", o:["operatorul +","operatorul =, unde operandul drept se convertește la tipul celui stâng","operatorul /","apelurile de funcții"], a:1, e:"La atribuire (n = a) valoarea din dreapta se convertește la tipul variabilei din stânga."},
{c:"c7", q:"Ce rezultă din expresia (double) a / b pentru int a = 1, b = 2?", o:["0","0.5","1","eroare"], a:1, e:"a devine double, apoi b se convertește implicit la double → împărțire reală = 0.5."},
{c:"c7", q:"Conversia predefinit → TAD se realizează:", o:["explicit, prin operator de conversie","implicit, prin constructor","nu este posibilă","prin funcții statice"], a:1, e:"Un constructor cu un parametru de tip predefinit (ex. Complex(double a, double b=0)) face conversia implicită."},
{c:"c7", q:"Cum arată operatorul de conversie din Rational în double?", o:["double operator()","operator double()","double Rational::convert()","operator=(double)"], a:1, e:"operator tipPredefinit() – fără tip returnat în antet și fără parametri."},
{c:"c7", q:"Ce returnează operator double() dacă scrie return (m/n); cu int m=1, n=2?", o:["0.5","0 (împărțire întreagă convertită la double)","1","eroare de compilare"], a:1, e:"m/n se calculează întâi în int = 0, abia apoi devine 0.0. Corect: return (double)m/n;"},
{c:"c7", q:"Conversia TAD → TAD poate fi realizată:", o:["doar prin constructori","doar prin operatori","prin constructori (implicit) sau prin operatori (explicit)","nu este posibilă"], a:2, e:"Ex.: constructor ComplexAlgebric(ComplexTrigonometric) sau operator ComplexAlgebric() în clasa sursă."},
{c:"c7", q:"Verbul care sugerează o relație de ASOCIERE este:", o:["a fi","a avea","a conduce","niciunul"], a:2, e:"Asocierea corespunde oricărui verb diferit de 'a fi' (derivare) și 'a avea' (agregare)."},
{c:"c7", q:"'Profesorul predă mai multe discipline' este o asociere:", o:["simplă","multiplă","recursivă","de derivare"], a:1, e:"Un obiect asociant e legat de mai multe obiecte asociate → asociere multiplă."},
{c:"c7", q:"Când se implementează o asociere printr-o CLASĂ NOUĂ?", o:["la asocieri simple unidirecționale","la asocieri bidirecționale m:n sau când legătura are proprietăți/operații proprii","niciodată","doar la agregare"], a:1, e:"Ex.: CarteImprumutata (Client–Carte, cu dataImprumut, dataRestituire)."},
{c:"c7", q:"Cum se marchează în UML o asociere multiplă ordonată?", o:["cu * lângă clasă","cu textul {ordonat} lângă clasa asociată","cu romb plin","cu săgeată triunghiulară"], a:1, e:"Obiectele asociate formează o listă ordonată."},
{c:"c7", q:"La implementarea asocierii simple prin pointer, cum se poate 'relaxa încapsularea' pentru a accesa datele clasei asociate?", o:["date public, metode friend sau extinderea interfeței (getteri)","doar prin moștenire","prin funcții virtuale","nu este necesar"], a:0, e:"În exemplul salariat–post s-a folosit getSalar() (extinderea interfeței)."},

// ---------- Curs 8 ----------
{c:"c8", q:"Relația de agregare corespunde verbului:", o:["a fi","a avea","a face","a conduce"], a:1, e:"Agregarea = HasA: clasa A are ca parte clasa B."},
{c:"c8", q:"Agregarea este o asociere:", o:["binară, unidirecțională, de tip 1:n","ternară, bidirecțională","binară, bidirecțională, m:n","recursivă, mereu"], a:0, e:"Definiția din curs: caz particular de asociere binară, unidirecțională, 1:n."},
{c:"c8", q:"Cum se implementează agregarea recursivă (ex. Salariat are un șef Salariat)?", o:["atribut obiect Salariat sef;","atribut pointer Salariat *sef;","moștenire","funcție friend"], a:1, e:"O clasă nu poate conține un obiect de propriul tip, deci se folosește pointer."},
{c:"c8", q:"Relația de derivare corespunde exprimării:", o:["A are un B","A este un (fel de) B","A folosește B","A conține mai mulți B"], a:1, e:"Derivarea = IsA / 'is kind of'."},
{c:"c8", q:"Specializarea 'Pătratul este și romb, și dreptunghi' este un exemplu de:", o:["specializare simplă","specializare multiplă","agregare","asociere"], a:1, e:"Clasa derivată are mai multe clase de bază."},
{c:"c8", q:"Un membru protected al bazei, la derivare PUBLIC, devine în clasa derivată:", o:["public","protected","private","inaccesibil"], a:1, e:"Derivarea public păstrează nivelurile: protected → protected, public → public."},
{c:"c8", q:"Un membru public al bazei, la derivare PRIVATE, devine în clasa derivată:", o:["public","protected","private","inaccesibil"], a:2, e:"La derivarea private, membrii public și protected devin private."},
{c:"c8", q:"Membrii private ai clasei de bază sunt, în clasa derivată:", o:["accesibili ca protected","accesibili ca private","inaccesibili direct","accesibili doar la derivare public"], a:2, e:"Indiferent de modul de derivare, membrii private ai bazei nu pot fi accesați direct."},
{c:"c8", q:"Care elemente ale clasei de bază NU se moștenesc?", o:["atributele protected","metodele publice","constructorii, destructorii și elementele friend","metodele virtuale"], a:2, e:"Constructorii, destructorii și prieteniile nu se moștenesc."},
{c:"c8", q:"Pentru class C : public A, public B { }; ordinea apelului constructorilor la crearea unui obiect C este:", o:["C, A, B","A, B, C","B, A, C","C, B, A"], a:1, e:"Întâi bazele în ordinea din lista de derivare, apoi derivata. Destructorii: C, B, A."},
{c:"c8", q:"Ordinea de apel a destructorilor pentru class C : public A, public B este:", o:["A, B, C","C, B, A","C, A, B","B, A, C"], a:1, e:"Ordinea inversă constructorilor: derivata, apoi bazele în ordine inversă."},
{c:"c8", q:"Fie class B : public A; A a; B b; Care atribuire este permisă fără cod suplimentar?", o:["b = a;","a = b;","ambele","niciuna"], a:1, e:"Derivată → bază e permis ('sursa acoperă destinația'). b = a necesită un constructor B(A)."},
{c:"c8", q:"Cum se transmit parametrii către constructorul bazei?", o:["prin apel explicit în corpul constructorului derivatei","prin lista de inițializare: Derivata(...) : Baza(...)","automat, după nume","prin funcții friend"], a:1, e:"Ex.: Pixel(int x, int y, int c) : Punct(x, y) { col = c; }"},

// ---------- Curs 9 ----------
{c:"c9", q:"Ce problemă apare la clasa doctorand derivată din student și profesor (ambele derivate din persoana)?", o:["nu se poate compila niciodată","atributele lui persoana se moștenesc în două exemplare","constructorii nu se apelează","nu poate avea metode"], a:1, e:"Problema diamantului: doctorand are două câmpuri nume (student::nume și profesor::nume)."},
{c:"c9", q:"Cum se asigură o singură copie a bazei comune în moștenirea multiplă?", o:["derivare private","derivare virtual public în clasele intermediare","funcții virtuale","clase friend"], a:1, e:"class student : virtual public persoana; class profesor : virtual public persoana;"},
{c:"c9", q:"Legarea statică (early binding) înseamnă:", o:["adresa metodei se decide la execuție","adresa metodei se fixează la compilare–linkeditare","metoda e statică","metoda nu are parametri"], a:1, e:"Este legarea implicită pentru metodele clasice (nevirtuale)."},
{c:"c9", q:"Legarea dinamică (late binding) se obține prin:", o:["funcții inline","funcții virtuale","funcții statice","supraîncărcare"], a:1, e:"La compilare se construiește o tabelă de adrese, iar decizia se ia la execuție."},
{c:"c9", q:"Ce afișează codul DACĂ tiparire() NU este virtuală în punct?", code:`punct p(1,2);
pixel pi(5,6,7);
punct *pp = &pi;
pp->tiparire();`, o:["din deriv (5,6,7)","din baza (5,6)","eroare","nimic"], a:1, e:"Fără virtual, metoda se alege după tipul pointerului (punct*) la compilare."},
{c:"c9", q:"Care metode NU pot fi virtuale?", o:["destructorii","constructorii și metodele statice","metodele const","metodele publice"], a:1, e:"Constructorii și metodele statice nu pot fi virtuale."},
{c:"c9", q:"Cum se declară o metodă virtuală pură?", o:["virtual void f() {}","virtual void f() = 0;","pure void f();","void f() virtual;"], a:1, e:"virtual ... = 0; – {} gol ar fi o metodă virtuală nulă."},
{c:"c9", q:"O clasă este abstractă dacă:", o:["toate metodele sunt virtuale","are cel puțin o metodă virtuală pură","nu are constructor","are doar atribute protected"], a:1, e:"Este suficientă o singură metodă virtuală pură."},
{c:"c9", q:"Ce este INCORECT pentru clasa abstractă figura?", code:`class figura {
public:
    virtual double arie() = 0;
};`, o:["figura *f;","figura A;","class cerc : public figura {...};","f = &unCerc;"], a:1, e:"Nu se pot crea obiecte ale unei clase abstracte; pointerii spre ea sunt permiși."},
{c:"c9", q:"Unde se declară cuvântul virtual pentru metodele polimorfice?", o:["în clasa de bază","doar în clasele derivate","în main","în lista de derivare"], a:0, e:"Metodele virtuale se declară în clasa de bază; în derivate pot fi moștenite sau redefinite."},

// ---------- Curs 10 ----------
{c:"c10", q:"Polimorfismul este:", o:["mecanismul prin care aceeași formă sintactică are înțelesuri diferite în funcție de context","moștenirea multiplă","ascunderea datelor","crearea de obiecte"], a:0, e:"Definiția din curs."},
{c:"c10", q:"Supraîncărcarea funcțiilor/operatorilor este, conform cursului, polimorfism:", o:["de moștenire","parametric","dinamic","abstract"], a:1, e:"Supraîncărcarea = polimorfism parametric."},
{c:"c10", q:"La polimorfismul prin suprascriere (tip a), alegerea metodei se face:", o:["la execuție","la compilare–linkeditare","aleator","de către utilizator"], a:1, e:"Tip a – compilare; tip b (virtual) – execuție."},
{c:"c10", q:"Cum apelezi versiunea din baza B a metodei f, din interiorul A::f()?", o:["f();","this->f();","B::f();","base.f();"], a:2, e:"Calificarea cu numele bazei. Simplu f() ar apela recursiv A::f la infinit."},
{c:"c10", q:"Ce se întâmplă dacă în A::f() (A derivată din B) se apelează f() fără prefix?", o:["se apelează B::f()","apel recursiv infinit al lui A::f()","eroare de compilare","nimic"], a:1, e:"f() se referă la metoda clasei curente, deci se autoapelează."},
{c:"c10", q:"Ce afișează programul?", code:`class B { public: virtual void f() { cout << "B"; } };
class A : public B { public: void f() { cout << "A"; } };
A a; B b;
B *p = &b; p->f();
p = &a;    p->f();`, o:["BB","BA","AA","AB"], a:1, e:"f este virtuală în B, deci se alege după tipul real al obiectului: B, apoi A."},
{c:"c10", q:"Ce afișează programul (aceleași clase, dar f NU este virtuală)?", code:`class B { public: void f() { cout << "B"; } };
class A : public B { public: void f() { cout << "A"; } };
A a; B *p = &a; p->f();
a.f();`, o:["AA","BA","BB","AB"], a:1, e:"Prin pointer B* fără virtual → B::f; prin obiectul a → A::f (suprascriere). Rezultat: BA."},
{c:"c10", q:"Care este antetul corect al operatorului << pentru o clasă proprie?", o:["void operator<<(NumeClasa)","friend ostream& operator<<(ostream&, const NumeClasa&)","ostream operator<<()","istream& operator<<(istream&, NumeClasa&)"], a:1, e:"Funcție globală friend: primul operand este fluxul; returnează ostream& pentru înlănțuire."},
{c:"c10", q:"De ce operatorii << și >> pentru clase proprii se definesc ca funcții globale (friend), nu ca membri?", o:["din motive de viteză","pentru că primul operand este fluxul (cout/cin), nu obiectul clasei noastre","pentru că sunt statici","pentru că nu pot accesa this"], a:1, e:"Ca membru, operandul stâng ar trebui să fie obiectul nostru (z << cout)."},
{c:"c10", q:"Ce clase/obiecte declară header-ul iostream?", o:["istream, ostream, cin, cout","fstream, ifstream","string, vector","stdio, printf"], a:0, e:"Fluxul de intrare (istream), de ieșire (ostream) și obiectele cin, cout."},

// ---------- Curs 11 ----------
{c:"c11", q:"O clasă template (generică) este:", o:["același lucru cu o clasă abstractă","o clasă ale cărei atribute au un tip cunoscut abia la instanțiere","o clasă fără metode","o clasă cu metode virtuale pure"], a:1, e:"A nu se confunda clasa generică (template) cu clasa abstractă!"},
{c:"c11", q:"Cum se definește în afara clasei metoda tip() a clasei template vector<T>?", o:["void vector::tip() {}","template <class T> void vector<T>::tip() {}","void vector<T>::tip() {}","template void tip<T>() {}"], a:1, e:"Se repetă antetul template și clasa se califică cu parametrul: vector<T>::"},
{c:"c11", q:"Cum se instanțiază un obiect al clasei template Triplet pentru întregi?", o:["Triplet t<int>;","Triplet<int> t;","Triplet(int) t;","template Triplet t;"], a:1, e:"NumeClasa<TipConcret> obiect;"},
{c:"c11", q:"Care este un antet template valid cu parametru non-tip?", o:["template <class T, int dim>","template <int>","template class<T>","template (class T)"], a:0, e:"Antetul poate conține, pe lângă class T, și parametri obișnuiți."},
{c:"c11", q:"Un șablon de proiectare (design pattern) este compus din:", o:["nume, problemă, soluție, costuri–beneficii","clasă, obiect, metodă","template, tip, valoare","header, sursă, executabil"], a:0, e:"Cele 4 elemente din definiția cursului."},
{c:"c11", q:"Clasificarea șabloanelor de proiectare după SCOP este:", o:["creaționale, structurale, comportamentale","statice, dinamice","simple, multiple","abstracte, concrete"], a:0, e:"După domeniu de aplicabilitate: aplicate claselor sau obiectelor."},
{c:"c11", q:"Care dintre următoarele este șablon creațional aplicat CLASELOR?", o:["Abstract Factory","Builder","Singleton","Factory Method"], a:3, e:"Conform cursului: Abstract Factory, Builder, Singleton – obiecte; Factory Method – clase."},
{c:"c11", q:"Scopul șablonului Abstract Factory este:", o:["să garanteze o singură instanță","să ofere o interfață pentru crearea familiilor de obiecte înrudite fără a specifica clasele concrete","să adapteze o interfață la alta","să parcurgă o colecție"], a:1, e:"Abstract Factory (Kit) creează familii de produse compatibile."},
{c:"c11", q:"Care este principalul DEZAVANTAJ al Abstract Factory?", o:["clientul depinde de clasele concrete","este greu de adăugat un nou tip de produs","nu permite schimbarea familiei de produse","produce obiecte incompatibile"], a:1, e:"Interfața fabricii abstracte fixează produsele; extinderea cere modificarea ei și a tuturor subclaselor."},
{c:"c11", q:"În Abstract Factory, clientul folosește:", o:["direct clasele concrete și operatorul new","doar interfețele FabricaAbstractă și ProdusAbstract","doar FabricaConcretă","variabile globale"], a:1, e:"Numele produselor concrete sunt izolate în fabricile concrete."},
{c:"c11", q:"În exemplul de curs, ce obiect creează ff->CreareFormaCurba() dacă ff = new FabricaFormeSimple?", o:["Elipsa","Cerc","Patrat","Dreptunghi"], a:1, e:"FabricaFormeSimple: curbă → Cerc, dreaptă → Patrat. FabricaFormeGenerale: Elipsa, Dreptunghi."}
];
