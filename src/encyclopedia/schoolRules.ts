// Lesson identifier, textbook page, then identities from this topic.
export const schoolRules: [number, number, string[]][] = [
  [1, 7, ["(a+b)+c=a+(b+c)", "(ab)c=a(bc)", "a(b-c)=ab-ac"]],
  [2, 5, ["a=bq+r,\\quad 0\\le r<b,\\quad b>0", "b\\mid a\\iff r=0"]],
  [3, 4, ["\\frac ab<\\frac cd\\iff ad<bc,\\quad b,d>0"]],
  [4, 5, ["\\frac mn A=B\\iff A=\\frac{Bn}{m},\\quad m,n>0"]],
  [
    5,
    6,
    [
      "\\frac ab+\\frac cb=\\frac{a+c}b,\\quad b\\ne0",
      "\\frac ab+\\frac cd=\\frac{ad+bc}{bd},\\quad bd\\ne0",
    ],
  ],
  [6, 5, ["\\frac{nq+r}{n}=q+\\frac rn,\\quad 0\\le r<n"]],
  [7, 7, ["0{,}01=\\frac1{100}=10^{-2}", "0{,}1=10^{-1}=10\\cdot0{,}01"]],
  [8, 7, ["\\frac m{10^p}\\frac n{10^q}=\\frac{mn}{10^{p+q}}"]],
  [9, 7, ["\\frac{a}{b}=\\frac{10^n a}{10^n b},\\quad b\\ne0"]],
  [10, 20, ["A_{\\pm}=A(1\\pm p/100)", "A_2=A(1+p/100)(1-q/100)"]],
  [11, 20, ["A=\\frac{100B}{p},\\quad p>0", "p=100\\frac{B-A}A,\\quad A>0"]],
  [12, 9, ["\\sum_{i=1}^n x_i=n\\bar x", "x_n=n\\bar x-\\sum_{i=1}^{n-1}x_i"]],
  [13, 362, ["B\\in[AC]\\iff AB+BC=AC"]],
  [14, 524, ["M=\\left(\\frac{x_A+x_B}2,\\frac{y_A+y_B}2\\right)"]],
  [
    15,
    363,
    [
      "1^\\circ=60',\\quad1'=60''",
      "\\alpha+\\beta=90^\\circ\\Rightarrow\\beta=90^\\circ-\\alpha",
    ],
  ],
  [16, 362, ["\\angle AOB=2\\angle AOC=2\\angle COB"]],
  [17, 410, ["P=2(a+b),\\quad a=P/2-b"]],
  [
    18,
    439,
    [
      "\\sum\\alpha_i=(n-2)180^\\circ",
      "N_{\\rm diag}=\\frac{n(n-3)}2",
      "\\alpha_{\\rm ext}=\\frac{360^\\circ}n",
      "a=2R\\sin\\frac{\\pi}n=2r\\tan\\frac{\\pi}n",
      "S=\\frac12 Pr=\\frac{na^2}{4\\tan(\\pi/n)}",
    ],
  ],
  [19, 410, ["S=ab,\\quad d=\\sqrt{a^2+b^2}", "S=a^2=\\frac{d^2}2\\quad(a=b)"]],
  [20, 474, ["S=2(ab+bc+ca)", "d=\\sqrt{a^2+b^2+c^2}"]],
  [
    21,
    4,
    [
      "2\\mid n\\iff d_0\\in\\{0,2,4,6,8\\}",
      "5\\mid n\\iff d_0\\in\\{0,5\\}",
      "10\\mid n\\iff d_0=0",
      "3\\mid n\\iff 3\\mid\\sum d_i",
      "9\\mid n\\iff 9\\mid\\sum d_i",
      "4\\mid n\\iff4\\mid(10d_1+d_0)",
    ],
  ],
  [
    22,
    5,
    [
      "\\gcd(a,b)=\\gcd(b,a\\bmod b),\\quad b>0",
      "\\operatorname{lcm}(a,b)=\\frac{ab}{\\gcd(a,b)},\\quad a,b>0",
    ],
  ],
  [
    23,
    6,
    [
      "m=\\operatorname{lcm}(b,d),\\quad\\frac ab=\\frac{a(m/b)}m,\\quad\\frac cd=\\frac{c(m/d)}m",
    ],
  ],
  [
    24,
    6,
    [
      "\\frac ab\\cdot\\frac cd=\\frac{ac}{bd},\\quad bd\\ne0",
      "\\frac ab:\\frac cd=\\frac{ad}{bc},\\quad bcd\\ne0",
    ],
  ],
  [25, 6, ["\\frac ab-\\frac cd=\\frac{ad-bc}{bd},\\quad bd\\ne0"]],
  [26, 9, ["\\frac ab=\\frac cd\\iff ad=bc,\\quad bd\\ne0"]],
  [
    27,
    9,
    [
      "v_{\\rm avg}=\\frac{\\sum s_i}{\\sum t_i}",
      "s=(v_1+v_2)t,\\quad s=|v_1-v_2|t",
    ],
  ],
  [28, 9, ["x_1y_1=x_2y_2=k\\ne0"]],
  [29, 8, ["a-b=a+(-b)", "\\big|-a\\big|=|a|,\\quad a+(-a)=0"]],
  [30, 93, ["-(a-b+c)=-a+b-c", "(a+b)(c+d)=ac+ad+bc+bd"]],
  [31, 8, ["(-a)b=-(ab),\\quad(-a)(-b)=ab"]],
  [32, 9, ["1:n\\Rightarrow L=n\\ell"]],
  [33, 548, ["\\frac{S_2}{S_1}=\\left(\\frac{a_2}{a_1}\\right)^2"]],
  [34, 445, ["C=\\pi d=2\\pi R,\\quad R=\\frac C{2\\pi}"]],
  [
    35,
    446,
    ["S=\\pi R^2=\\frac{\\pi d^2}4", "S=\\pi(R^2-r^2),\\quad0\\le r<R"],
  ],
  [36, 524, ["I:(+,+),\\ II:(-,+),\\ III:(-,-),\\ IV:(+,-)"]],
  [
    37,
    524,
    ["y_A=y_B\\Rightarrow AB=|x_B-x_A|", "x_A=x_B\\Rightarrow AB=|y_B-y_A|"],
  ],
  [38, 363, ["a\\perp b\\iff\\angle(a,b)=90^\\circ"]],
  [39, 364, ["a\\parallel b,\\ c\\perp a\\Rightarrow c\\perp b"]],
  [40, 31, ["ax^n+bx^n=(a+b)x^n", "(ax^m)(bx^n)=abx^{m+n}"]],
  [
    41,
    33,
    [
      "(a+b)^2=a^2+2ab+b^2",
      "(a-b)^2=a^2-2ab+b^2",
      "(a+b)(a-b)=a^2-b^2",
      "(a+b)^3=a^3+3a^2b+3ab^2+b^3",
      "(a-b)^3=a^3-3a^2b+3ab^2-b^3",
      "a^3+b^3=(a+b)(a^2-ab+b^2)",
      "a^3-b^3=(a-b)(a^2+ab+b^2)",
    ],
  ],
  [
    42,
    33,
    [
      "ab+ac=a(b+c)",
      "ax+ay+bx+by=(a+b)(x+y)",
      "P(x)=(x-c)Q(x)+P(c)",
      "P(c)=0\\iff(x-c)\\mid P(x)",
    ],
  ],
  [
    43,
    93,
    [
      "ax+b=0\\Rightarrow x=-b/a,\\quad a\\ne0",
      "0x=0\\Rightarrow x\\in\\mathbb R,\\quad b\\ne0\\Rightarrow\\{x:0x=b\\}=\\varnothing",
    ],
  ],
  [44, 93, ["S=p_1n_1+p_2n_2"]],
  [45, 93, ["ax+b=cx+d\\iff(a-c)x=d-b"]],
  [46, 254, ["y=f(x),\\quad x\\in D(f),\\ y\\in E(f)"]],
  [47, 255, ["f(x_0)=0\\iff (x_0,0)\\in\\Gamma_f"]],
  [48, 226, ["y=f(x),\\ g(x,y)=0\\Rightarrow g(x,f(x))=0"]],
  [49, 226, ["ax+by=c,\\ dx+ey=f\\Rightarrow(ae-bd)x=ce-bf"]],
  [
    50,
    363,
    ["\\alpha+\\beta=180^\\circ,\\quad\\gamma=180^\\circ-\\beta=\\alpha"],
  ],
  [51, 364, ["a\\parallel b\\Rightarrow\\alpha_1+\\alpha_2=180^\\circ"]],
  [
    52,
    374,
    ["\\gamma=180^\\circ-\\alpha-\\beta", "\\gamma_{\\rm ext}=\\alpha+\\beta"],
  ],
  [
    53,
    401,
    [
      "AB=AC\\Rightarrow \\angle B=\\angle C=\\frac{180^\\circ-\\angle A}{2}",
      "AB=AC,\\ M\\in[BC],\\ BM=MC\\Rightarrow AM^2=AB^2-\\frac{BC^2}4",
    ],
  ],
  [54, 374, ["|a-b|<c<a+b", "a>b\\iff \\angle A>\\angle B"]],
  [
    55,
    376,
    ["a=a',\\ b=b',\\ C=C'\\Rightarrow\\triangle ABC\\cong\\triangle A'B'C'"],
  ],
  [
    56,
    376,
    [
      "a=a',\\ b=b',\\ c=c'\\Rightarrow\\triangle ABC\\cong\\triangle A'B'C'",
      "a=a',\\ B=B',\\ C=C'\\Rightarrow\\triangle ABC\\cong\\triangle A'B'C'",
    ],
  ],
  [
    57,
    445,
    [
      "OT=R,\\ OT\\perp PT\\Rightarrow PT^2=PO^2-R^2",
      "PA=PB,\\quad OA\\perp PA,\\ OB\\perp PB,\\ OA=OB",
    ],
  ],
  [
    58,
    446,
    [
      "\\angle ACB=\\tfrac12 m(\\overset{\\frown}{AB}),\\quad C\\notin\\overset{\\frown}{AB}",
      "AB=2R\\Rightarrow\\angle ACB=90^\\circ",
    ],
  ],
  [
    59,
    42,
    [
      "\\frac{AC}{BC}=\\frac AB,\\quad B\\ne0,\\ C\\ne0",
      "\\frac{a^2-b^2}{a-b}=a+b,\\quad a\\ne b",
    ],
  ],
  [
    60,
    121,
    [
      "\\frac{P(x)}{Q(x)}=0\\iff P(x)=0,\\ Q(x)\\ne0",
      "\\frac AB=\\frac CD\\iff AD=BC,\\quad BD\\ne0",
    ],
  ],
  [61, 42, ["\\frac AB\\pm\\frac CD=\\frac{AD\\pm BC}{BD},\\quad BD\\ne0"]],
  [
    62,
    31,
    [
      "a^ma^n=a^{m+n}",
      "\\frac{a^m}{a^n}=a^{m-n},\\quad a\\ne0",
      "(a^m)^n=a^{mn}",
      "(ab)^n=a^nb^n",
      "\\left(\\frac ab\\right)^n=\\frac{a^n}{b^n},\\quad b\\ne0",
    ],
  ],
  [
    63,
    31,
    [
      "a^0=1,\\quad a\\ne0",
      "a^{-n}=\\frac1{a^n},\\quad a\\ne0",
      "\\left(\\frac ab\\right)^{-n}=\\left(\\frac ba\\right)^n,\\quad ab\\ne0",
    ],
  ],
  [
    64,
    53,
    [
      "\\sqrt{a^2}=|a|",
      "\\sqrt{ab}=\\sqrt a\\sqrt b,\\quad a,b\\ge0",
      "\\sqrt{\\frac ab}=\\frac{\\sqrt a}{\\sqrt b},\\quad a\\ge0,\\ b>0",
    ],
  ],
  [
    65,
    53,
    [
      "\\sqrt{a^2b}=|a|\\sqrt b,\\quad b\\ge0",
      "a\\sqrt b=\\sqrt{a^2b},\\quad a,b\\ge0",
    ],
  ],
  [
    65,
    54,
    [
      "\\sqrt[n]{ab}=\\sqrt[n]a\\sqrt[n]b,\\quad a,b\\ge0",
      "\\sqrt[n]{\\frac ab}=\\frac{\\sqrt[n]a}{\\sqrt[n]b},\\quad a\\ge0,\\ b>0",
      "\\sqrt[m]{\\sqrt[n]a}=\\sqrt[mn]a,\\quad a\\ge0",
    ],
  ],
  [
    66,
    93,
    [
      "D=b^2-4ac,\\quad a\\ne0",
      "D>0\\Rightarrow x_{1,2}=\\frac{-b\\pm\\sqrt D}{2a}",
      "D=0\\Rightarrow x=-\\frac{b}{2a}",
      "D<0\\Rightarrow\\{x\\in\\mathbb R:ax^2+bx+c=0\\}=\\varnothing",
    ],
  ],
  [
    67,
    94,
    [
      "x_1+x_2=-\\frac ba,\\quad x_1x_2=\\frac ca,\\quad a\\ne0",
      "ax^2+bx+c=a(x-x_1)(x-x_2)",
    ],
  ],
  [
    68,
    94,
    [
      "ax^2+bx=0\\iff x=0\\ \\lor\\ x=-b/a,\\quad a\\ne0",
      "ax^2+c=0\\iff x^2=-c/a,\\quad a\\ne0",
    ],
  ],
  [
    69,
    409,
    [
      "d_1^2+d_2^2=2(a^2+b^2)",
      "S=ah_a=ab\\sin\\alpha=\\frac12d_1d_2\\sin\\varphi",
    ],
  ],
  [70, 410, ["m=\\frac{a+b}2,\\quad S=mh"]],
  [71, 410, ["d_1^2+d_2^2=4a^2", "S=\\frac{d_1d_2}2=a^2\\sin\\alpha"]],
  [
    72,
    377,
    [
      "A=A',\\ B=B'\\Rightarrow\\triangle ABC\\sim\\triangle A'B'C'",
      "\\frac{a}{a'}=\\frac{b}{b'}=\\frac{c}{c'}=k\\Rightarrow \\frac{P}{P'}=k",
    ],
  ],
  [73, 548, ["S_1:S_2=k^2,\\quad P_1:P_2=k"]],
  [
    74,
    392,
    [
      "c^2=a^2+b^2,\\quad h_c=\\frac{ab}c",
      "h_c^2=pq,\\quad p+q=c",
      "a^2=cp,\\quad b^2=cq",
      "R=\\frac c2,\\quad r=\\frac{a+b-c}2",
    ],
  ],
  [
    75,
    392,
    [
      "\\sin A=\\frac ac,\\quad\\cos A=\\frac bc",
      "\\tan A=\\frac ab,\\quad\\cot A=\\frac ba",
      "\\sin A=\\cos B,\\quad A+B=90^\\circ",
    ],
  ],
  [
    76,
    376,
    [
      "S=\\frac{ah_a}{2}=\\frac{ab\\sin C}{2}",
      "p=\\frac{a+b+c}2,\\quad S=\\sqrt{p(p-a)(p-b)(p-c)}",
      "S=pr=\\frac{abc}{4R}",
    ],
  ],
  [
    77,
    410,
    ["S=\\frac{a+b}{2}h", "\\displaystyle S=\\frac12d_1d_2\\sin\\varphi"],
  ],
  [78, 109, ["ax>b\\iff x>b/a,\\quad a>0", "ax>b\\iff x<b/a,\\quad a<0"]],
  [
    79,
    133,
    ["\\frac{P}{Q}>0\\iff PQ>0", "\\frac{P}{Q}\\ge0\\iff PQ\\ge0,\\ Q\\ne0"],
  ],
  [
    80,
    109,
    ["(x>a)\\land(x>b)\\iff x>\\max(a,b)", "(x<a)\\lor(x<b)\\iff x<\\max(a,b)"],
  ],
  [81, 280, ["y=a(x-h)^2+k,\\quad V=(h,k),\\ a\\ne0"]],
  [
    82,
    256,
    [
      "x_V=-\\frac b{2a},\\quad y_V=-\\frac D{4a}",
      "a>0\\Rightarrow y\\ge y_V,\\quad a<0\\Rightarrow y\\le y_V",
    ],
  ],
  [83, 226, ["x+y=s,\\ xy=p\\Rightarrow t^2-st+p=0,\\quad t\\in\\{x,y\\}"]],
  [
    84,
    240,
    [
      "a_n=a_1+(n-1)d",
      "a_n=\\frac{a_{n-1}+a_{n+1}}2,\\quad n\\ge2",
      "S_n=\\frac{n(a_1+a_n)}2=\\frac n2(2a_1+(n-1)d)",
    ],
  ],
  [
    85,
    241,
    [
      "b_n=b_1q^{n-1}",
      "b_n^2=b_{n-1}b_{n+1},\\quad n\\ge2",
      "S_n=b_1\\frac{1-q^n}{1-q},\\quad q\\ne1",
      "S_n=nb_1,\\quad q=1",
      "S_\\infty=\\frac{b_1}{1-q},\\quad |q|<1",
    ],
  ],
  [
    86,
    347,
    [
      "0\\le P(A)\\le1,\\quad P(\\overline A)=1-P(A)",
      "P(A\\cup B)=P(A)+P(B)-P(A\\cap B)",
    ],
  ],
  [
    87,
    349,
    [
      "\\bar x=\\frac{\\sum n_ix_i}{\\sum n_i}",
      "\\operatorname{Me}(x_1\\le\\cdots\\le x_{2k})=\\frac{x_k+x_{k+1}}2",
      "\\operatorname{Me}(x_1\\le\\cdots\\le x_{2k+1})=x_{k+1}",
    ],
  ],
  [88, 524, ["d(A,B)=\\sqrt{(x_B-x_A)^2+(y_B-y_A)^2}"]],
  [
    89,
    524,
    [
      "(x-a)^2+(y-b)^2=R^2",
      "\\ x^2+y^2+Dx+Ey+F=0\\Rightarrow R^2=\\frac{D^2+E^2}{4}-F",
    ],
  ],
  [
    90,
    535,
    [
      "\\vec{AB}=(x_B-x_A,y_B-y_A)",
      "\\|u\\|=\\sqrt{u_x^2+u_y^2}",
      "\\lambda u+v=(\\lambda u_x+v_x,\\lambda u_y+v_y)",
    ],
  ],
  [
    91,
    536,
    ["u\\cdot v=u_xv_x+u_yv_y", "u\\perp v\\iff u\\cdot v=0,\\quad u,v\\ne0"],
  ],
  [
    92,
    376,
    [
      "\\cos A=\\frac{b^2+c^2-a^2}{2bc}",
      "\\cos B=\\frac{a^2+c^2-b^2}{2ac}",
      "\\cos C=\\frac{a^2+b^2-c^2}{2ab}",
    ],
  ],
  [93, 376, ["a=2R\\sin A,\\quad b=2R\\sin B,\\quad c=2R\\sin C"]],
  [
    94,
    446,
    [
      "l=R\\theta,\\quad S=\\frac12R^2\\theta=\\frac12Rl,\\quad\\theta\\ (\\mathrm{rad})",
      "l=\\frac{\\pi R\\alpha}{180},\\quad S=\\frac{\\pi R^2\\alpha}{360},\\quad \\alpha^\\circ",
    ],
  ],
  [
    95,
    547,
    [
      "(x,y)\\mapsto(x,-y),\\quad (x,y)\\mapsto(-x,y)",
      "(x,y)\\mapsto(-x,-y)",
      "(x,y)\\mapsto(-y,x)\\quad(+90^\\circ)",
    ],
  ],
  [
    96,
    548,
    [
      "\\overrightarrow{OA'}=k\\overrightarrow{OA}",
      "A'=O+k(A-O),\\quad A'B'=|k|AB",
    ],
  ],
  [
    97,
    54,
    [
      "a^{m/n}=\\sqrt[n]{a^m},\\quad a>0,\\ n\\in\\mathbb N",
      "\\sqrt[2n]{a^{2n}}=|a|,\\quad\\sqrt[2n+1]{a^{2n+1}}=a",
    ],
  ],
  [
    98,
    254,
    [
      "D(1/f)=\\{x\\in D(f):f(x)\\ne0\\}",
      "D(\\sqrt f)=\\{x\\in D(f):f(x)\\ge0\\}",
      "D(\\ln f)=\\{x\\in D(f):f(x)>0\\}",
    ],
  ],
  [
    99,
    95,
    [
      "|x|=\\begin{cases}x&x\\ge0\\\\-x&x<0\\end{cases}",
      "|x|=a\\iff x=\\pm a,\\quad a\\ge0",
      "|x|\\le a\\iff -a\\le x\\le a,\\quad a\\ge0",
    ],
  ],
  [
    100,
    144,
    [
      "\\sqrt{f(x)}=g(x)\\iff f(x)=g^2(x),\\ g(x)\\ge0",
      "\\sqrt f=\\sqrt g\\iff f=g,\\ f\\ge0",
    ],
  ],
  [
    101,
    154,
    [
      "\\sqrt f<g\\iff 0\\le f<g^2,\\ g>0",
      "\\sqrt f\\ge g\\iff f\\ge0,\\ (g\\le0\\lor f\\ge g^2)",
    ],
  ],
  [
    106,
    298,
    [
      "v(t)=s'(t),\\quad a(t)=v'(t)",
      "\\bar v=\\frac{s(t+\\Delta t)-s(t)}{\\Delta t}",
    ],
  ],
  [
    106,
    297,
    [
      "\\begin{aligned}C'&=0,\\qquad x'=1\\\\(x^n)'&=nx^{n-1},\\quad x>0\\\\(1/x)'&=-1/x^2,\\quad x\\ne0\\\\(\\sqrt x)'&=\\frac1{2\\sqrt x},\\quad x>0\\\\(\\sqrt[n]x)'&=\\frac1{n\\sqrt[n]{x^{n-1}}},\\quad x>0\\end{aligned}",
      "\\begin{aligned}(\\sin x)'&=\\cos x\\\\(\\cos x)'&=-\\sin x\\\\(\\tan x)'&=\\frac1{\\cos^2x},\\quad\\cos x\\ne0\\\\(\\cot x)'&=-\\frac1{\\sin^2x},\\quad\\sin x\\ne0\\end{aligned}",
      "\\begin{aligned}(e^x)'&=e^x\\\\(a^x)'&=a^x\\ln a,\\quad a>0\\\\(\\ln x)'&=1/x,\\quad x>0\\\\(\\log_a x)'&=\\frac1{x\\ln a},\\quad x>0,\\ 0<a\\ne1\\end{aligned}",
    ],
  ],
  [107, 298, ["k=f'(x_0)=\\tan\\alpha", "y=f(x_0)+f'(x_0)(x-x_0)"]],
  [
    108,
    311,
    [
      "f'>0\\Rightarrow f\\nearrow,\\quad f'<0\\Rightarrow f\\searrow",
      "f':+\\to-\\Rightarrow\\max,\\quad f':-\\to+\\Rightarrow\\min",
    ],
  ],
  [
    109,
    298,
    [
      "(Cf)'=Cf'",
      "(f\\pm g)'=f'\\pm g'",
      "(fg)'=f'g+fg'",
      "\\left(\\frac fg\\right)'=\\frac{f'g-fg'}{g^2},\\quad g\\ne0",
      "(f(g(x)))'=f'(g(x))g'(x)",
    ],
  ],
  [
    110,
    460,
    [
      "C\\notin\\overleftrightarrow{AB},\\ A\\ne B\\Rightarrow\\exists!\\,\\alpha:\\ A,B,C\\in\\alpha",
    ],
  ],
  [
    111,
    460,
    [
      "A,B\\in a,\\ C,D\\in b,\\quad V_{ABCD}>0\\Rightarrow a\\cap b=\\varnothing,\\ a\\nparallel b",
    ],
  ],
  [
    112,
    461,
    [
      "a\\parallel b,\\ b\\subset\\alpha,\\ a\\not\\subset\\alpha\\Rightarrow a\\parallel\\alpha",
    ],
  ],
  [
    113,
    461,
    [
      "\\alpha\\parallel\\beta,\\quad a\\subset\\alpha,\\quad b\\subset\\beta,\\quad a,b\\subset\\gamma\\Rightarrow a\\parallel b\\quad(\\gamma\\ne\\alpha,\\beta)",
    ],
  ],
  [114, 462, ["l^2=h^2+p^2,\\quad p=l\\cos\\alpha"]],
  [
    115,
    462,
    ["\\sin\\alpha=\\frac hl,\\quad \\tan\\alpha=\\frac hp,\\quad p>0"],
  ],
  [116, 462, ["S_{\\rm proj}=S|\\cos\\varphi|"]],
  [
    117,
    524,
    ["M=\\frac{A+B}2,\\quad AB=\\sqrt{\\Delta x^2+\\Delta y^2+\\Delta z^2}"],
  ],
  [
    118,
    536,
    [
      "u\\cdot v=u_xv_x+u_yv_y+u_zv_z",
      "\\cos\\varphi=\\frac{u\\cdot v}{\\|u\\|\\|v\\|},\\quad u,v\\ne0",
    ],
  ],
  [119, 162, ["a^{f(x)}=a^{g(x)}\\iff f(x)=g(x),\\quad 0<a\\ne1"]],
  [120, 171, ["a^f>a^g\\iff f>g,\\quad a>1", "a^f>a^g\\iff f<g,\\quad 0<a<1"]],
  [121, 163, ["a^{2x}+pa^x+q=0\\iff t^2+pt+q=0,\\quad t=a^x>0"]],
  [
    122,
    66,
    [
      "\\log_a 1=0,\\quad\\log_a a=1",
      "a^{\\log_a x}=x",
      "\\log_a(xy)=\\log_a x+\\log_a y",
      "\\log_a(x/y)=\\log_a x-\\log_a y",
      "\\log_a x^p=p\\log_a x",
      "\\log_a x=\\frac{\\log_b x}{\\log_b a}",
      "\\log_a b=\\frac1{\\log_b a}",
    ],
  ],
  [
    122,
    66,
    [
      "\\log_{a^m}x=\\frac1m\\log_a x,\\quad m\\ne0",
      "a^{\\log_b x}=x^{\\log_b a}",
    ],
  ],
  [
    123,
    180,
    [
      "\\log_a f=b\\iff f=a^b,\\quad 0<a\\ne1",
      "\\log_a f=\\log_a g\\iff f=g>0,\\quad0<a\\ne1",
    ],
  ],
  [
    124,
    191,
    [
      "\\log_a f>\\log_a g\\iff f>g>0,\\quad a>1",
      "\\log_a f>\\log_a g\\iff 0<f<g,\\quad0<a<1",
    ],
  ],
  [
    125,
    321,
    [
      "\\int(f\\pm g)\\,dx=\\int f\\,dx\\pm\\int g\\,dx",
      "\\int kf(x)\\,dx=kF(x)+C,\\quad F'=f",
    ],
  ],
  [
    125,
    321,
    [
      "\\int 1\\,dx=x+C",
      "\\int x^n\\,dx=\\frac{x^{n+1}}{n+1}+C,\\quad n\\ne-1,\\ x>0",
      "\\int\\sqrt{x}\\,dx=\\frac23x^{3/2}+C,\\quad x>0",
      "\\int e^x\\,dx=e^x+C",
      "\\int a^x\\,dx=\\frac{a^x}{\\ln a}+C,\\quad0<a\\ne1",
      "\\int\\frac{dx}x=\\ln|x|+C,\\quad x\\ne0",
      "\\int\\cos x\\,dx=\\sin x+C",
      "\\int\\sin x\\,dx=-\\cos x+C",
      "\\int\\frac{dx}{\\cos^2x}=\\tan x+C,\\quad\\cos x\\ne0",
      "\\int\\frac{dx}{\\sin^2x}=-\\cot x+C,\\quad\\sin x\\ne0",
    ],
  ],
  [
    126,
    322,
    [
      "\\int_a^a f(x)\\,dx=0",
      "\\int_b^a f(x)\\,dx=-\\int_a^b f(x)\\,dx",
      "\\int_a^b f(x)\\,dx=\\int_a^c f(x)\\,dx+\\int_c^b f(x)\\,dx",
    ],
  ],
  [
    127,
    322,
    [
      "S=\\int_a^b|f-g|\\,dx,\\quad a<b",
      "S=\\int_a^b(f-g)\\,dx,\\quad f\\ge g,\\ a<b",
    ],
  ],
  [
    128,
    336,
    ["0!=1,\\quad n!=n(n-1)!", "P_n=n!,\\quad A_n^k=\\frac{n!}{(n-k)!}"],
  ],
  [
    129,
    336,
    ["C_n^k=\\frac{n!}{k!(n-k)!}", "C_n^k=C_n^{n-k}", "C_n^0=C_n^n=1"],
  ],
  [
    130,
    348,
    [
      "P(A\\cap B)=P(A)P(B),\\quad A\\perp B",
      "P(A\\mid B)=\\frac{P(A\\cap B)}{P(B)},\\quad P(B)>0",
    ],
  ],
  [131, 474, ["V=Sh,\\quad V_{\\rm cube}=a^3"]],
  [132, 474, ["S_{\\rm lat}=Ph,\\quad S_{\\rm total}=2S+Ph"]],
  [
    133,
    488,
    ["V=\\frac13 Sh", "V_{\\rm frustum}=\\frac h3(S_1+\\sqrt{S_1 S_2}+S_2)"],
  ],
  [
    134,
    488,
    [
      "S_{\\rm lat}=\\frac12 P\\ell,\\quad \\ell^2=h^2+r^2",
      "S_{\\rm total}=S_{\\rm base}+\\frac12P\\ell",
    ],
  ],
  [
    135,
    499,
    ["S_{\\rm lat}=2\\pi Rh", "S_{\\rm total}=2\\pi R(R+h)", "V=\\pi R^2h"],
  ],
  [
    136,
    508,
    [
      "\\ell=\\sqrt{R^2+h^2}",
      "S_{\\rm lat}=\\pi R\\ell,\\quad S_{\\rm total}=\\pi R(R+\\ell)",
      "V=\\frac13\\pi R^2h",
      "V_{\\rm frustum}=\\frac{\\pi h}3(R^2+Rr+r^2)",
    ],
  ],
  [137, 517, ["S=4\\pi R^2=\\pi d^2"]],
  [138, 517, ["V=\\frac{4\\pi R^3}3=\\frac{\\pi d^3}6"]],
  [
    139,
    517,
    ["r^2=R^2-d^2,\\quad S_{\\rm disk}=\\pi(R^2-d^2),\\quad 0\\le d\\le R"],
  ],
];
