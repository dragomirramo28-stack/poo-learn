// Conținutul lecțiilor POO adaptat pentru Python 3 (Cursurile 2–11)
window.COURSES_PY = [
{
  id: "c2", nr: 2, icon: "🧩",
  title: "Particularități Python și TAD",
  subtitle: "Referințe la obiecte, gestiunea memoriei, argumente implicite, global, TAD vs class",
  sections: [
    { t: "Variabilele ca referințe",
      p: "În Python <b>toate valorile sunt obiecte</b>, iar variabilele sunt <b>referințe</b> (etichete) către obiecte din memorie. Pentru tipuri <b>mutabile</b> (<code>list</code>, <code>dict</code>, obiecte proprii), două variabile care referă același obiect văd aceleași modificări.",
      code: `a = [1, 2, 3]
ref = a           # ref și a referă ACEEAȘI listă
ref.append(4)     # a devine [1, 2, 3, 4]
print(a is ref)   # True (aceeași identitate în memorie)`,
      tip: "Pentru tipuri <b>imutabile</b> (<code>int</code>, <code>float</code>, <code>str</code>, <code>tuple</code>), o reatribuire (<code>x = 3</code>) leagă eticheta de un obiect nou, fără a-l modifica pe cel vechi." },
    { t: "Alocare și eliberare (Garbage Collector)",
      p: "Python <b>nu are</b> <code>new</code> și <code>delete</code> manuale. Obiectele se alocă automat în heap la creare și se eliberează automat prin <b>reference counting + Garbage Collector</b> când nu mai există referințe către ele. Instrucțiunea <code>del x</code> șterge doar <b>referința</b> (numele), nu forțează imediat eliberarea memoriei dacă mai există alte referințe.",
      code: `p = 100
tab = [0] * 100   # listă de 100 de elemente
del p             # elimină numele p din domeniul curent
del tab           # dacă nu mai există referințe, memoria va fi eliberată` },
    { t: "Funcții: argumente implicite și supraîncărcare",
      p: "Python nu are cuvântul <code>inline</code> (este interpretat/bytecode) și <b>nu permite două funcții cu același nume</b> în același domeniu (a doua o suprascrie pe prima). În schimb, comportamentul de supraîncărcare se obține elegant prin <b>parametri impliciți</b>, <code>*args</code> / <code>**kwargs</code> sau <code>@functools.singledispatch</code>.",
      code: `def desenare_punct(x, y, culoare=None):
    if culoare is None:
        print(f"Punct ({x}, {y})")
    else:
        print(f"Punct ({x}, {y}) culoare={culoare}")

desenare_punct(1, 2)
desenare_punct(1, 2, 0xFF0000)` },
    { t: "Domeniul de vizibilitate: global și nonlocal",
      p: "Echivalentul operatorului <code>::</code> din C++ pentru modificarea unei variabile globale ascunse într-o funcție este cuvântul cheie <code>global</code> (sau <code>nonlocal</code> pentru funcții imbricate). Citirea unei variabile globale merge fără <code>global</code>, dar <b>atribuirea</b> creează implicit o variabilă locală.",
      code: `x = 10            # global

def functie():
    global x      # indică faptul că modificăm variabila globală
    x = 2

functie()
print(x)          # 2` },
    { t: "Tipuri de date și TAD",
      p: "<ul><li><b>Predefinite</b>: <code>int</code>, <code>float</code>, <code>str</code>, <code>bool</code>, <code>list</code>, <code>dict</code>, <code>complex</code> (Python are chiar tipul <code>complex</code> integrat: <code>1+2j</code>!).</li><li><b>TAD (Tip Abstract de Date)</b> = <b>reprezentare + operații</b>.</li></ul>Dacă reprezentăm un TAD doar cu un <code>dict</code> și funcții separate, datele rămân <b>neprotejate</b> și decuplate de operații.",
      code: `# TAD simplist cu dicționar (echivalentul struct din C)
def creeaza_complex(re, im):
    return {"re": re, "im": im}

def suma(z1, z2):
    return {"re": z1["re"] + z2["re"], "im": z1["im"] + z2["im"]}

z = creeaza_complex(1, 2)
z["re"] = 999     # acces direct necontrolat` },
    { t: "TAD prin class în Python",
      p: "Folosirea construcției <code>class</code> grupează <b>starea</b> (atributele) și <b>comportamentul</b> (metodele) în aceeași unitate și permite încapsulare, moștenire și polimorfism.",
      code: `class Complex:
    def __init__(self, re=0, im=0):
        self.__re = re          # atribut "privat" (name mangling)
        self.__im = im

    def set_re(self, x):
        self.__re = x

    def afisare(self):
        print(f"{self.__re}+{self.__im}i")

z = Complex(1, 2)
z.afisare()
# z.__re = 0  -> AttributeError (nu accesează atributul real)` },
    { t: "Abstractizarea datelor ≠ POO",
      p: "<b>POO</b> privește programele ca <b>mulțimi de obiecte care cooperează</b>; obiectele sunt <b>instanțe ale claselor</b>, iar clasele fac parte dintr-o <b>ierarhie</b> corelată prin <b>moștenire</b>.<br>În Python <b>totul este obiect</b> (inclusiv numerele, funcțiile și clasele însele).",
      tip: "Noțiunile fundamentale rămân identice cu cele din curs: obiect, clasă, încapsulare, moștenire, polimorfism." }
  ]
},
{
  id: "c3", nr: 3, icon: "🏗️",
  title: "Clase, obiecte și constructori",
  subtitle: "Convenții de acces (_, __), atribute, self, __init__, @property",
  sections: [
    { t: "Definirea unei clase",
      p: "O clasă se definește cu cuvântul cheie <code>class</code>. Toate metodele se scriu indentat în corpul clasei (nu există separarea header/cpp).",
      code: `class Student:
    def __init__(self, nume, nr_matricol):
        self.nume = nume
        self.nr_matricol = nr_matricol

    def afisare(self):
        print(f"{self.nume} ({self.nr_matricol})")` },
    { t: "Încapsularea și convențiile de acces",
      p: "Python nu are cuvinte cheie <code>public</code> / <code>protected</code> / <code>private</code>, ci folosește <b>convenții de denumire</b>:<ul><li><code>nume</code> – <b>public</b> (accesibil de oriunde).</li><li><code>_nume</code> – <b>protected</b> (convenție: uz intern sau clase derivate).</li><li><code>__nume</code> – <b>private</b> (Python aplică <b>name mangling</b>: îl redenumește intern în <code>_NumeClasa__nume</code>, prevenind accesul accidental din exterior sau suprascrierea în subclase).</li></ul>",
      code: `class Cont:
    def __init__(self, sold):
        self._moneda = "RON"     # protected (convenție)
        self.__sold = sold       # private (name mangling)

    def get_sold(self):
        return self.__sold

c = Cont(500)
print(c.get_sold())   # 500
# print(c.__sold)     -> AttributeError` },
    { t: "Selectori, modificatori și @property",
      p: "La fel ca în curs: <b>selectorii</b> (getteri) citesc starea fără să o modifice, iar <b>modificatorii</b> (setteri) o alterează. În Python modul idiomatic este decoratorul <code>@property</code>, care păstrează sintaxa de atribut dar trece prin metode de validare.",
      code: `class Complex:
    def __init__(self, re=0, im=0):
        self.__re = re
        self.__im = im

    @property
    def re(self):                # selector (getter)
        return self.__re

    @re.setter
    def re(self, val):           # modificator (setter)
        self.__re = float(val)

z = Complex(1, 2)
z.re = 5          # apelează setter-ul
print(z.re)       # apelează getter-ul -> 5.0` },
    { t: "Parametrul self (echivalentul lui this)",
      p: "În Python, prima poziție din lista de parametri a oricărei metode de instanță este <code>self</code> – <b>referința către obiectul curent</b>. Spre deosebire de <code>this</code> din C++ (care e implicit), <code>self</code> se scrie <b>explicit</b> în definiția metodei, dar se transmite <b>automat</b> la apel.",
      code: `class Complex:
    def __init__(self, re=0, im=0):
        self.re = re
        self.im = im

    def add_complex(self, z1, z2):
        self.re = z1.re + z2.re
        self.im = z1.im + z2.im

z3 = Complex()
z3.add_complex(z1, z2)   # Python apelează Complex.add_complex(z3, z1, z2)` },
    { t: "Constructorul __init__ și parametri impliciți",
      p: "Metoda specială <code>__init__</code> inițializează instanța nou creată (alocarea propriu-zisă o face <code>__new__</code>). Nu returnează nimic (returnează implicit <code>None</code>).<br>Deoarece Python nu are supraîncărcare pe număr de parametri, o clasă are <b>un singur <code>__init__</code></b>, flexibil prin <b>valori implicite</b> — astfel nu apar ambiguitățile din C++!",
      code: `class Complex:
    def __init__(self, re=0.0, im=0.0):
        self.re = re
        self.im = im

z0 = Complex()        # 0.0 + 0.0i (ca constructorul implicit)
z1 = Complex(1)       # 1.0 + 0.0i (parametru implicit)
z2 = Complex(2, 3)    # 2.0 + 3.0i`,
      warn: "Nu folosi niciodată o listă/dicționar gol ca valoare implicită (<code>def __init__(self, elem=[])</code>) — ar fi partajată între toate instanțele! Folosește <code>elem=None</code> și <code>self.elem = [] if elem is None else list(elem)</code>." }
  ]
},
{
  id: "c4", nr: 4, icon: "📋",
  title: "Copiere, destructor și imutabilitate",
  subtitle: "Referință vs copy.copy vs copy.deepcopy, __del__, obiecte imutabile",
  sections: [
    { t: "Atribuire vs. Copiere superficială vs. Copiere adâncă",
      p: "În Python, <code>p2 = p1</code> <b>nu copiază obiectul</b> — doar creează o a doua referință către <b>același obiect</b>!<br>Pentru copiere reală se folosește modulul standard <code>copy</code>:<ul><li><code>copy.copy(obj)</code> – <b>copiere superficială</b> (shallow copy): creează un obiect nou, dar atributele mutabile interne (liste, dicționare, obiecte) rămân <b>referințe comune</b>.</li><li><code>copy.deepcopy(obj)</code> – <b>copiere adâncă</b> (deep copy): copiază recursiv și obiectele conținute.</li></ul>",
      code: `import copy

class Persoana:
    def __init__(self, cod, note):
        self.cod = cod
        self.note = note          # listă (mutabilă)

p1 = Persoana(1, [9, 10])
p_ref  = p1                       # aceeași instanță
p_shal = copy.copy(p1)            # instanță nouă, dar p_shal.note is p1.note!
p_deep = copy.deepcopy(p1)        # complet independentă

p1.note.append(8)
print(p_shal.note)                # [9, 10, 8] -> afectată!
print(p_deep.note)                # [9, 10]    -> neatinsă!` },
    { t: "Personalizarea copierii (__copy__ și __deepcopy__)",
      p: "Poți controla exact cum se copiază obiectele clasei tale definind metodele speciale <code>__copy__</code> și <code>__deepcopy__</code> (echivalentul constructorului de copiere din C++).",
      code: `class Persoana:
    def __init__(self, cod, note):
        self.cod = cod
        self.note = list(note)

    def __copy__(self):
        return Persoana(self.cod, self.note)   # creează o listă nouă` },
    { t: "Destructorul __del__ și managerii de context",
      p: "Metoda <code>__del__(self)</code> se apelează când obiectul urmează să fie colectat de Garbage Collector. Momentul exact al apelului <b>nu este garantat</b> (mai ales la referințe circulare).<br>Pentru resurse externe (fișiere, conexiuni), în Python se preferă <b>context managers</b> (<code>with</code>, metodele <code>__enter__</code> / <code>__exit__</code>).",
      code: `class Resursa:
    def __init__(self, nume):
        self.nume = nume
    def __del__(self):
        print(f"Eliberare {self.nume}")

r = Resursa("DB")
del r     # se apelează __del__ dacă nu mai există alte referințe` },
    { t: "Imutabilitate (echivalentul const)",
      p: "Python nu are cuvântul cheie <code>const</code>, dar oferă mecanisme clare pentru date constante:<ul><li><b>Convenție</b>: constantele se scriu cu MAJUSCULE (<code>VARSTA_MAJORAT = 18</code>), eventual adnotate cu <code>typing.Final</code>.</li><li><b>Atribute read-only</b>: <code>@property</code> <b>fără setter</b> (ex. CNP).</li><li><b>Obiecte complet imutabile</b>: <code>@dataclass(frozen=True)</code> — orice tentativă de modificare ridică <code>FrozenInstanceError</code>.</li></ul>",
      code: `from dataclasses import dataclass

@dataclass(frozen=True)
class ComplexConst:
    re: float
    im: float

z = ComplexConst(1, 2)
# z.re = 5   -> FrozenInstanceError!

class Persoana:
    def __init__(self, cnp):
        self.__cnp = cnp
    @property
    def cnp(self):        # doar citire (fără @cnp.setter)
        return self.__cnp` }
  ]
},
{
  id: "c5", nr: 5, icon: "⚙️",
  title: "Static, clasă și supraîncărcarea operatorilor",
  subtitle: "Atribute de clasă, @staticmethod, @classmethod, dunder methods (+, -, [], ==)",
  sections: [
    { t: "Atribute de clasă (echivalentul static)",
      p: "Un atribut definit <b>direct în corpul clasei</b> (în afara lui <code>__init__</code>) aparține clasei și este <b>partajat de toate instanțele</b> (un singur exemplar comun).",
      code: `class Familie:
    nr_membri = 0                  # atribut de clasă (static)

    def __init__(self):
        Familie.nr_membri += 1     # se modifică pe CLASA, nu pe self!

m1, m2, m3 = Familie(), Familie(), Familie()
print(Familie.nr_membri)           # 3`,
      warn: "Dacă scrii <code>self.nr_membri += 1</code>, Python creează un atribut <b>de instanță</b> nou care umbrește atributul de clasă! Modifică mereu prin <code>Familie.nr_membri</code> sau <code>cls.nr_membri</code>." },
    { t: "@staticmethod și @classmethod",
      p: "<ul><li><code>@staticmethod</code> – nu primește nici <code>self</code>, nici <code>cls</code>; funcție utilitară grupată în clasă (ca metoda statică din C++).</li><li><code>@classmethod</code> – primește <b>clasa</b> ca prim parametru (<code>cls</code>); poate accesa/modifica atributele de clasă și funcționează corect la moștenire.</li></ul>Ambele se pot apela atât pe clasă (<code>Specie.mareste()</code>), cât și pe instanță.",
      code: `class Specie:
    nr_indivizi = 0

    @classmethod
    def mareste_nr(cls):
        cls.nr_indivizi += 1
        return cls.nr_indivizi

    @staticmethod
    def info():
        return "Clasa Specie"

print(Specie.mareste_nr())   # 1
print(Specie.info())` },
    { t: "De ce nu există friend în Python?",
      p: "În Python încapsularea este bazată pe convenție („we are all consenting adults”), deci nu există cuvântul cheie <code>friend</code>. O funcție externă poate folosi proprietățile publice (<code>@property</code>) sau metodele de acces ale clasei.",
      code: `class Punct:
    def __init__(self, x=0, y=0):
        self.x, self.y = x, y

def mijloc(p1, p2):
    return Punct((p1.x + p2.x) / 2, (p1.y + p2.y) / 2)` },
    { t: "Supraîncărcarea operatorilor (Dunder Methods)",
      p: "În Python operatorii se supraîncarcă prin <b>metode speciale</b> (double underscore — „dunder”) definite în clasă:<code>__add__</code> (+), <code>__sub__</code> (-), <code>__mul__</code> (*), <code>__truediv__</code> (/), <code>__eq__</code> (==), <code>__lt__</code> (<).<br><b>Operatorul <code>=</code> (atribuirea) NU poate fi supraîncărcat în Python</b> — el leagă întotdeauna un nume de un obiect.",
      code: `class Complex:
    def __init__(self, re=0, im=0):
        self.re, self.im = re, im

    def __add__(self, other):          # z1 + z2 sau z1 + x
        if isinstance(other, (int, float)):
            return Complex(self.re + other, self.im)
        return Complex(self.re + other.re, self.im + other.im)

    def __radd__(self, other):         # x + z1 (operanzi inversați!)
        return self.__add__(other)

a, b = Complex(1, 2), Complex(3, 4)
c = a + b       # __add__
d = 2.5 + a     # float.__add__(Complex) -> NotImplemented => a.__radd__(2.5)`,
      tip: "<code>__radd__</code> (reflected add) rezolvă elegant problema operanzilor inversați (<code>x + z</code>) pentru care în C++ aveai nevoie de <code>friend</code>!" },
    { t: "Operatorul de indexare [] (__getitem__ / __setitem__)",
      p: "Accesul <code>a[i]</code> apelează <code>__getitem__(self, i)</code>, iar atribuirea <code>a[i] = val</code> apelează <code>__setitem__(self, i, val)</code>.",
      code: `class Vector:
    def __init__(self, dim=10):
        self._tab = [0.0] * dim

    def __getitem__(self, i):
        return self._tab[i]

    def __setitem__(self, i, val):
        self._tab[i] = val

v = Vector(5)
v[3] = 2.5       # __setitem__
print(v[3])      # __getitem__ -> 2.5` }
  ]
},
{
  id: "c6", nr: 6, icon: "🔧",
  title: "Operatori speciali",
  subtitle: "__getattr__ (proxy/iterator), __call__, += (__iadd__), __new__, clasa Sir",
  sections: [
    { t: "Delegare și iteratori (__getattr__, __iter__, __next__)",
      p: "Python nu are operatorul <code>-&gt;</code>, dar ideea de <b>smart pointer / proxy</b> se implementează prin <code>__getattr__</code> (delegă accesul la atribute/metode spre obiectul intern), iar <b>iteratorii</b> au protocol nativ: <code>__iter__</code> și <code>__next__</code>.",
      code: `class Smart:
    def __init__(self, tinta):
        self._tinta = tinta
        self.apeluri = 0

    def __getattr__(self, nume):        # apelat când atributul nu e pe Smart
        self.apeluri += 1
        return getattr(self._tinta, nume)

class Multime:
    def __init__(self, elem):
        self._elem = list(elem)
    def __iter__(self):
        return iter(self._elem)         # suportă direct for x in m:` },
    { t: "Operatorul () – obiecte apelabile (__call__)",
      p: "Definind <code>__call__(self, *args)</code>, o instanță poate fi apelată ca o funcție: <code>A(2, 3)</code> sau <code>A()</code>.",
      code: `class Matrice:
    def __init__(self, l, c):
        self.l, self.c = l, c
        self.tab = [[0.0] * c for _ in range(l)]

    def __call__(self, i=None, j=None):
        if i is None:                       # A() -> anulează matricea
            self.tab = [[0.0] * self.c for _ in range(self.l)]
        else:
            return self.tab[i][j]           # A(i, j) -> elementul

A = Matrice(4, 4)
print(A(2, 3))
A()   # resetează la 0` },
    { t: "De ce nu există ++ și --? Folosim += (__iadd__)",
      p: "Python <b>nu are operatorii <code>++</code> și <code>--</code></b> (pentru că numerele sunt imutabile și sintaxa ar crea ambiguitate cu semnul <code>+</code>). În schimb, există atribuirea compusă <code>+=</code> (<code>__iadd__</code>) și <code>-=</code> (<code>__isub__</code>).",
      code: `class Ceas:
    def __init__(self, secunde=0):
        self.secunde = secunde

    def __iadd__(self, delta):    # c += 1
        self.secunde += delta
        return self

c = Ceas(1200)
c += 1
print(c.secunde)   # 1201` },
    { t: "Controlul alocării: __new__ vs __init__",
      p: "Echivalentul supraîncărcării lui <code>operator new</code> este metoda statică <code>__new__(cls, ...)</code>: ea <b>creează și returnează</b> obiectul gol, înainte ca <code>__init__</code> să îl inițializeze.",
      code: `class Obiect:
    def __new__(cls, *args, **kwargs):
        print("Alocare instanță", cls.__name__)
        return super().__new__(cls)

    def __init__(self, val):
        self.val = val` },
    { t: "Exemplu complet: clasa Sir",
      p: "În Python șirurile nu au nevoie de gestionare manuală a memoriei, iar operatorii <code>+</code>, <code>len()</code>, <code>[]</code> și <code>str()</code> se definesc curat prin metode dunder.",
      code: `class Sir:
    def __init__(self, s=""):
        self._s = str(s)

    def __add__(self, other):
        return Sir(self._s + other._s)

    def __len__(self):
        return len(self._s)

    def __getitem__(self, i):
        return self._s[i]

    def __str__(self):
        return self._s

s1, s2 = Sir("cucu"), Sir("baba")
s3 = s1 + s2
print(s3, len(s3))   # cucubaba 8` }
  ]
},
{
  id: "c7", nr: 7, icon: "🔄",
  title: "Conversii și relații de asociere",
  subtitle: "Conversii (int/float/str, __float__, @classmethod), UML, asociere simplă/multiplă/m:n",
  sections: [
    { t: "Conversii implicite și explicite",
      p: "<ul><li><b>Implicite</b>: între tipuri numerice compatibile (<code>int + float → float</code>, <code>float + complex → complex</code>). Python este însă <b>strongly typed</b>: <code>\"5\" + 2</code> dă <code>TypeError</code>, nu convertește automat!</li><li><b>Explicite</b>: prin constructorii tipurilor: <code>int(x)</code>, <code>float(x)</code>, <code>str(x)</code>, <code>bool(x)</code>.</li></ul>",
      code: `a, b = 1, 2
print(a / b)        # 0.5 (împărțire reală implicit în Python 3!)
print(a // b)       # 0   (împărțire întreagă)
print(float(a))     # 1.0` },
    { t: "Conversii utilizator: TAD → predefinit",
      p: "Echivalentul lui <code>operator double()</code> din C++ sunt metodele speciale <code>__float__</code>, <code>__int__</code>, <code>__bool__</code>, <code>__str__</code>.",
      code: `class Rational:
    def __init__(self, m=0, n=1):
        self.m, self.n = m, n

    def __float__(self):          # apelat de float(q)
        return self.m / self.n

    def __str__(self):            # apelat de str(q) și print(q)
        return f"{self.m}/{self.n}"

q = Rational(1, 2)
print(float(q))     # 0.5` },
    { t: "Conversii utilizator: TAD → TAD",
      p: "Se realizează fie printr-un <b>constructor alternativ (<code>@classmethod</code>)</b> în clasa destinație, fie printr-o metodă explicită <code>to_...()</code> în clasa sursă.",
      code: `import math

class ComplexTrigonometric:
    def __init__(self, r, fi):
        self.r, self.fi = r, fi
    def re(self): return self.r * math.cos(self.fi)
    def im(self): return self.r * math.sin(self.fi)
    def to_algebric(self):
        return ComplexAlgebric(self.re(), self.im())

class ComplexAlgebric:
    def __init__(self, re=0, im=0):
        self.re, self.im = re, im

    @classmethod
    def din_trigonometric(cls, zt):
        return cls(zt.re(), zt.im())

zt = ComplexTrigonometric(1, 0)
za = ComplexAlgebric.din_trigonometric(zt)   # 1.0 + 0.0i` },
    { t: "Relații între clase (UML) și asociere",
      p: "Modelarea UML este independentă de limbaj:<ul><li><b>Asociere</b> – orice verb diferit de „a fi” și „a avea” (Șofer <i>conduce</i> Mașină).</li><li><b>Agregare</b> – verbul <b>„a avea”</b> (HasA).</li><li><b>Derivare</b> – verbul <b>„a fi”</b> (IsA).</li></ul>Implementarea asocierii în Python:<ul><li><b>Simplă</b>: atribut referință spre obiectul asociat (<code>self.post = post</code>).</li><li><b>Multiplă</b>: o <b>listă</b> (ordonată) sau un <b>set</b> (neordonată) de referințe.</li><li><b>Bidirecțională m:n / cu atribute proprii</b>: o <b>clasă nouă</b> care abstractizează relația.</li></ul>",
      code: `class Post:
    def __init__(self, nr, salariu):
        self.nr, self.salariu = nr, salariu

class Salariat:
    def __init__(self, cod, post):
        self.cod = cod
        self.post = post                 # asociere simplă
    def tip_salar(self):
        print(f"Salariu: {self.post.salariu}")

class CarteImprumutata:                  # asociere m:n prin clasă nouă
    def __init__(self, client, carte, data_imprumut, data_restituire):
        self.client = client
        self.carte = carte
        self.data_imprumut = data_imprumut
        self.data_restituire = data_restituire` }
  ]
},
{
  id: "c8", nr: 8, icon: "🌳",
  title: "Agregare și derivare",
  subtitle: "Agregare fixă/variabilă/recursivă, moștenire, super(), isinstance/issubclass",
  sections: [
    { t: "Relația de agregare (HasA)",
      p: "Clasa A <b>are ca parte</b> Clasa B:<ul><li><b>Fixă</b>: atribute fixe (ex. <code>Dreptunghi</code> are 2 <code>Punct</code>e).</li><li><b>Variabilă</b>: colecție dinamică (<code>list</code> de obiecte).</li><li><b>Recursivă</b>: referință spre un obiect de același tip (<code>self.sef = sef</code>, implicit <code>None</code>) — nu e nevoie de pointeri speciali, toate variabilele sunt deja referințe!</li></ul>",
      code: `class Punct:
    def __init__(self, x=0, y=0):
        self.x, self.y = x, y

class Dreptunghi:                         # agregare fixă
    def __init__(self, x1, y1, x2, y2):
        self.p1 = Punct(x1, y1)
        self.p2 = Punct(x2, y2)

class Salariat:                           # agregare recursivă
    def __init__(self, nume, sef=None):
        self.nume = nume
        self.sef = sef                    # alt Salariat sau None` },
    { t: "Relația de derivare / moștenire (IsA)",
      p: "Sintaxă: <code>class Derivata(Baza):</code>. Toate clasele în Python 3 moștenesc implicit din <code>object</code>.<br>Nu există derivare <code>private</code> sau <code>protected</code> — moștenirea este întotdeauna echivalentă cu derivarea <code>public</code> din C++.",
      code: `class Persoana:
    def __init__(self, nume, varsta):
        self._nume = nume
        self._varsta = varsta

    def afisare(self):
        print(f"{self._nume}, {self._varsta} ani")

class Student(Persoana):                  # Student ESTE O Persoana
    def __init__(self, nume, varsta, nr_matricol):
        super().__init__(nume, varsta)    # apel constructor bază
        self.nr_matricol = nr_matricol

    def afisare_student(self):
        self.afisare()
        print(f"Matricol: {self.nr_matricol}")` },
    { t: "super() și ordinea constructorilor",
      p: "Spre deosebire de C++, în Python constructorul clasei de bază <b>nu se apelează automat</b> dacă derivata definește propriul <code>__init__</code> — trebuie apelat explicit prin <code>super().__init__(...)</code>!<br>Dacă derivata <b>nu</b> definește <code>__init__</code>, îl moștenește automat pe cel al bazei.",
      tip: "Folosește mereu <code>super().__init__(...)</code> în locul lui <code>Persoana.__init__(self, ...)</code> — este esențial la moștenirea multiplă." },
    { t: "Tranzitivitate, isinstance și substituție",
      p: "Moștenirea este tranzitivă (<code>Angajat → Persoana → Om</code>). Orice funcție care așteaptă o <code>Persoana</code> acceptă un <code>Student</code> (principiul substituției).",
      code: `s = Student("Ana", 20, 1234)
print(isinstance(s, Student))      # True
print(isinstance(s, Persoana))     # True
print(issubclass(Student, Persoana)) # True` }
  ]
},
{
  id: "c9", nr: 9, icon: "💎",
  title: "Moștenire multiplă, MRO și clase abstracte",
  subtitle: "Problema diamantului, MRO (C3), super() cooperativ, ABC și @abstractmethod",
  sections: [
    { t: "Moștenirea multiplă și MRO (Method Resolution Order)",
      p: "Python suportă moștenire multiplă: <code>class Doctorand(Student, Profesor):</code>.<br>Pentru <b>problema diamantului</b> nu există <code>virtual public</code> — Python rezolvă automat ordinea de căutare a metodelor și atributelor printr-un algoritm determinist numit <b>MRO (C3 Linearization)</b>. Poți inspecta ordinea cu <code>Clasa.mro()</code> sau <code>Clasa.__mro__</code>.",
      code: `class Persoana:
    def __init__(self, nume, **kw):
        super().__init__(**kw)
        self.nume = nume

class Student(Persoana):
    def __init__(self, nr_matr, **kw):
        super().__init__(**kw)
        self.nr_matr = nr_matr

class Profesor(Persoana):
    def __init__(self, cod, **kw):
        super().__init__(**kw)
        self.cod = cod

class Doctorand(Student, Profesor):
    def __init__(self, an, **kw):
        super().__init__(**kw)
        self.an = an

d = Doctorand(nume="Ion", nr_matr=1, cod=2, an=3)
print(Doctorand.mro())
# [Doctorand, Student, Profesor, Persoana, object]
print(d.nume)   # o SINGURĂ copie a atributului nume!`,
      tip: "Datorită lui <code>super()</code> cooperativ și MRO, <code>Persoana.__init__</code> se apelează <b>o singură dată</b>, nu de două ori!" },
    { t: "Legare dinamică nativă (toate metodele sunt virtuale)",
      p: "În Python <b>NU există cuvântul cheie <code>virtual</code></b>: <b>toate metodele au legare dinamică (late binding) implicit</b>! Metoda se rezolvă întotdeauna la execuție după tipul real al obiectului.",
      code: `class Punct:
    def __init__(self, x, y):
        self.x, self.y = x, y
    def tiparire(self):
        print(f"din baza ({self.x}, {self.y})")

class Pixel(Punct):
    def __init__(self, x, y, color):
        super().__init__(x, y)
        self.color = color
    def tiparire(self):
        print(f"din deriv ({self.x}, {self.y}, {self.color})")

for obj in [Punct(1, 2), Pixel(5, 6, 7)]:
    obj.tiparire()   # apel polimorfic automat!` },
    { t: "Clase abstracte și metode abstracte (modulul abc)",
      p: "Echivalentul claselor abstracte și funcțiilor virtuale pure (<code>= 0</code>) din C++ este modulul standard <code>abc</code>: clasa moștenește din <code>ABC</code>, iar metodele abstracte se decorează cu <code>@abstractmethod</code>.<br>O clasă abstractă <b>nu poate fi instanțiată</b> (ridică <code>TypeError</code>) până când subclasele nu implementează toate metodele abstracte.",
      code: `from abc import ABC, abstractmethod

class Figura(ABC):
    @abstractmethod
    def arie(self):
        pass

class Patrat(Figura):
    def __init__(self, lat):
        self.lat = lat
    def arie(self):
        return self.lat * self.lat

class Cerc(Figura):
    def __init__(self, r):
        self.r = r
    def arie(self):
        return 3.14 * self.r * self.r

# f = Figura()      -> TypeError: Can't instantiate abstract class
for f in [Patrat(2), Cerc(1)]:
    print(f.arie())   # 4, 3.14` }
  ]
},
{
  id: "c10", nr: 10, icon: "🎭",
  title: "Polimorfism și intrări/ieșiri",
  subtitle: "Overriding, super(), Duck Typing, __str__ / __repr__, fișiere cu with",
  sections: [
    { t: "Polimorfism prin suprascriere (Overriding)",
      p: "O subclasă redefinește o metodă moștenită cu același nume. Pentru a apela versiunea din clasa de bază în interiorul metodei redefinite se folosește <code>super().f()</code> (altfel, <code>self.f()</code> ar produce <b>recursie infinită</b>, ca în C++).",
      code: `class B:
    def f(self):
        print("din B")

class A(B):
    def f(self):
        super().f()      # apelează B.f()
        print("din A")

A().f()   # din B / din A` },
    { t: "Duck Typing – polimorfismul specific Python",
      p: "<i>„If it walks like a duck and quacks like a duck, then it is a duck.”</i><br>În Python două clase <b>nu trebuie neapărat să aibă o clasă de bază comună</b> pentru a fi folosite polimorfic — este suficient să implementeze metoda așteptată (ex. <code>arie()</code> sau <code>deseneaza()</code>).",
      code: `class Cerc:
    def arie(self): return 3.14 * 4

class Patrat:
    def arie(self): return 16

def afiseaza_aria(forma):   # nu cere un tip de bază comun!
    print(forma.arie())

for x in [Cerc(), Patrat()]:
    afiseaza_aria(x)` },
    { t: "Intrări/ieșiri: __str__ și __repr__ (echivalentul <<)",
      p: "În loc să supraîncarci <code>&lt;&lt;</code> ca în C++, în Python definești:<ul><li><code>__str__(self)</code> – reprezentare prietenoasă pentru utilizator (folosită de <code>print(obj)</code> și <code>str(obj)</code>).</li><li><code>__repr__(self)</code> – reprezentare tehnică/pentru debug (folosită în consolă și în liste).</li></ul>",
      code: `class NrComplex:
    def __init__(self, re=0.0, im=0.0):
        self.re, self.im = re, im

    def __str__(self):
        return f"{self.re}+{self.im}i"

    def __repr__(self):
        return f"NrComplex({self.re}, {self.im})"

    @classmethod
    def citire(cls):
        re = float(input("Re: "))
        im = float(input("Im: "))
        return cls(re, im)

z = NrComplex(3, 4)
print(z)          # 3+4i  (__str__)
print([z])        # [NrComplex(3, 4)]  (__repr__)` },
    { t: "Fluxuri de fișiere cu with",
      p: "Citirea/scrierea în fișiere se face cu <code>with open(...) as f:</code>, care <b>închide automat fișierul</b> la ieșirea din bloc (chiar și în caz de excepție).",
      code: `with open("date.txt", "w", encoding="utf-8") as f:
    f.write("Salut POO!\\n")

with open("date.txt", "r", encoding="utf-8") as f:
    continut = f.read()` }
  ]
},
{
  id: "c11", nr: 11, icon: "🏭",
  title: "Generice (typing) și Design Patterns",
  subtitle: "Generic[T], TypeVar, clasificare Design Patterns, Abstract Factory în Python",
  sections: [
    { t: "Programare generică în Python (typing.Generic)",
      p: "Python are tipizare dinamică, deci o clasă precum <code>Triplet</code> funcționează oricum cu orice tip de date. Pentru <b>verificare statică a tipurilor</b> (mypy, IDE-uri) și documentare clară — echivalentul claselor <code>template</code> din C++ — se folosesc <code>TypeVar</code> și <code>Generic[T]</code> din modulul <code>typing</code>.",
      code: `from typing import TypeVar, Generic, List

T = TypeVar("T")

class Triplet(Generic[T]):
    def __init__(self, a1: T, a2: T, a3: T):
        self.a1, self.a2, self.a3 = a1, a2, a3

    def numara_elemente(self) -> int:
        return 3

t_int: Triplet[int] = Triplet(1, 2, 3)
t_str: Triplet[str] = Triplet("a", "b", "c")`,
      tip: "În Python 3.12+ există și sintaxa scurtă: <code>class Triplet[T]:</code>." },
    { t: "Clasa generică Vector[T]",
      p: "Exemplul de curs rescris în Python cu <code>Generic[T]</code>:",
      code: `class Vector(Generic[T]):
    def __init__(self, elem: List[T] | None = None):
        self._v: List[T] = list(elem) if elem else []

    def adauga(self, x: T) -> None:
        self._v.append(x)

    def tip(self) -> None:
        print("\\t".join(str(x) for x in self._v))

vi = Vector[int]([1, 2, 3, 4])
vi.tip()` },
    { t: "Șabloane de proiectare (Design Patterns)",
      p: "Șabloanele de proiectare sunt <b>independente de limbaj</b>! Structura și clasificarea din curs rămân identice:<ul><li>Componente: <b>nume, problemă, soluție, costuri–beneficii</b>.</li><li>După scop: <b>creaționale</b>, <b>structurale</b>, <b>comportamentale</b>.</li><li>După domeniu: aplicate <b>claselor</b> (moștenire) sau <b>obiectelor</b> (compunere/delegare).</li><li>Creaționale studiate: <b>Abstract Factory</b>, <b>Builder</b>, <b>Singleton</b> (obiecte) și <b>Factory Method</b> (clase).</li></ul>" },
    { t: "Abstract Factory în Python",
      p: "Aceiași 5 participanți: <b>FabricaAbstractă</b>, <b>FabricaConcretă</b>, <b>ProdusAbstract</b>, <b>ProdusConcret</b>, <b>Client</b>. Clientul lucrează doar cu interfețele abstracte (<code>ABC</code>).<br>✅ Izolează clasele concrete, schimbare ușoară a familiei, consistență.<br>❌ Greu de extins cu noi tipuri de produse.",
      code: `from abc import ABC, abstractmethod

class FormaGeometrica(ABC):                      # ProdusAbstract
    _total = 0
    def __init__(self):
        self._id = FormaGeometrica._total
        FormaGeometrica._total += 1
    @abstractmethod
    def deseneaza(self): pass

class Cerc(FormaGeometrica):
    def deseneaza(self): print(f"Cerc {self._id}: deseneaza")
class Patrat(FormaGeometrica):
    def deseneaza(self): print(f"Patrat {self._id}: deseneaza")
class Elipsa(FormaGeometrica):
    def deseneaza(self): print(f"Elipsa {self._id}: deseneaza")
class Dreptunghi(FormaGeometrica):
    def deseneaza(self): print(f"Dreptunghi {self._id}: deseneaza")

class FabricaForme(ABC):                         # FabricaAbstractă
    @abstractmethod
    def creare_forma_curba(self) -> FormaGeometrica: pass
    @abstractmethod
    def creare_forma_dreapta(self) -> FormaGeometrica: pass

class FabricaFormeSimple(FabricaForme):          # FabricaConcretă 1
    def creare_forma_curba(self):   return Cerc()
    def creare_forma_dreapta(self): return Patrat()

class FabricaFormeGenerale(FabricaForme):        # FabricaConcretă 2
    def creare_forma_curba(self):   return Elipsa()
    def creare_forma_dreapta(self): return Dreptunghi()

# Client
ff: FabricaForme = FabricaFormeGenerale()        # doar aici schimbi familia
forme = [ff.creare_forma_curba(), ff.creare_forma_dreapta(), ff.creare_forma_curba()]
for f in forme:
    f.deseneaza()` }
  ]
}
];
