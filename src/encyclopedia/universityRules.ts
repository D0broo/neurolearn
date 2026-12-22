// Lesson identifier, textbook page, then identities from this topic.
export const universityRules: [string, number, string[]][] = [
  [
    "sets",
    4,
    [
      "A\\setminus B=A\\cap B^c",
      "(A\\cup B)^c=A^c\\cap B^c",
      "(A\\cap B)^c=A^c\\cup B^c",
      "A\\cap(B\\cup C)=(A\\cap B)\\cup(A\\cap C)",
    ],
  ],
  [
    "functions",
    8,
    ["(f\\circ g)(x)=f(g(x))", "f^{-1}(f(x))=x,\\quad f:D\\leftrightarrow E"],
  ],
  [
    "function",
    12,
    [
      "\\lim_{x\\to a}(f+g)=A+B",
      "\\lim_{x\\to a}fg=AB",
      "\\lim_{x\\to a}\\frac fg=\\frac AB,\\quad B\\ne0",
    ],
  ],
  [
    "sides",
    12,
    [
      "f(a-0)=\\lim_{x\\uparrow a}f(x),\\qquad f(a+0)=\\lim_{x\\downarrow a}f(x)",
    ],
  ],
  [
    "uncertainty",
    14,
    [
      "\\frac00,\\ \\frac{\\infty}{\\infty},\\ \\infty-\\infty,\\ 0\\cdot\\infty,\\ 1^\\infty,\\ 0^0,\\ \\infty^0",
      "\\sqrt u-\\sqrt v=\\frac{u-v}{\\sqrt u+\\sqrt v},\\quad u,v\\ge0,\\ u+v>0",
    ],
  ],
  [
    "sequences",
    16,
    [
      "x_n\\le y_n\\le z_n,\\quad x_n,z_n\\to L\\Rightarrow y_n\\to L",
      "x_n\\le x_{n+1}\\le M\\Rightarrow\\lim x_n=\\sup_n x_n",
    ],
  ],
  [
    "standard",
    17,
    [
      "\\lim_{x\\to0}\\frac{\\sin x}x=1",
      "\\lim_{x\\to0}\\frac{1-\\cos x}{x^2}=\\frac12",
      "\\lim_{x\\to0}\\frac{\\tan x}x=1",
    ],
  ],
  [
    "standard",
    18,
    [
      "\\lim_{x\\to0}\\frac{e^x-1}x=1",
      "\\lim_{x\\to0}\\frac{\\ln(1+x)}x=1",
      "\\lim_{x\\to0}\\frac{a^x-1}x=\\ln a,\\quad a>0",
    ],
  ],
  [
    "equivalents",
    19,
    [
      "\\alpha\\sim\\beta\\iff\\alpha=\\beta+o(\\beta)",
      "\\sqrt{1+x}-1\\sim\\frac x2,\\quad x\\to0",
    ],
  ],
  [
    "continuity",
    21,
    [
      "\\lim_{h\\to0}\\big(f(a+h)-f(a)\\big)=0\\iff f\\in C(a)",
      "\\lim_{x\\to a}f(x)=f(a)",
    ],
  ],
  [
    "derivative",
    24,
    [
      "(f^{-1})'(f(x))=\\frac1{f'(x)},\\quad f'(x)\\ne0",
      "(\\sinh x)'=\\cosh x",
      "(\\cosh x)'=\\sinh x",
      "(\\tanh x)'=\\frac1{\\cosh^2 x}",
      "(\\coth x)'=-\\frac1{\\sinh^2x},\\quad x\\ne0",
    ],
  ],
  [
    "derivative",
    25,
    [
      "\\frac{dy}{dx}=\\frac{y'(t)}{x'(t)},\\quad x'(t)\\ne0",
      "(\\ln|u|)'=\\frac{u'}u,\\quad u\\ne0",
    ],
  ],
  [
    "differential",
    26,
    [
      "d(uv)=u\\,dv+v\\,du",
      "d(u/v)=\\frac{v\\,du-u\\,dv}{v^2},\\quad v\\ne0",
      "f(x+h)\\approx f(x)+f'(x)h,\\quad h\\to0",
    ],
  ],
  ["differential", 27, ["(uv)^{(n)}=\\sum_{k=0}^n\\binom nk u^{(k)}v^{(n-k)}"]],
  ["mean", 28, ["(f(b)-f(a))g'(c)=(g(b)-g(a))f'(c),\\quad a<c<b"]],
  ["hospital", 28, ["\\lim_{x\\to0}\\frac{e^x-1}x=\\lim_{x\\to0}e^x=1"]],
  [
    "taylor",
    29,
    [
      "R_n(x)=\\frac{f^{(n+1)}(\\xi)}{(n+1)!}(x-a)^{n+1}",
      "e^x=1+x+\\frac{x^2}2+\\frac{x^3}6+o(x^3),\\quad x\\to0",
      "\\sin x=x-\\frac{x^3}6+o(x^3),\\quad x\\to0",
      "\\cos x=1-\\frac{x^2}2+o(x^2),\\quad x\\to0",
    ],
  ],
  [
    "extrema",
    31,
    [
      "f':+\\to-\\Rightarrow\\max,\\quad f':-\\to+\\Rightarrow\\min",
      "f''>0\\Rightarrow f(x)\\ge f(a)+f'(a)(x-a)",
    ],
  ],
  [
    "graph",
    32,
    [
      "k=\\lim_{x\\to+\\infty}\\frac{f(x)}x,\\quad b=\\lim_{x\\to+\\infty}(f(x)-kx)",
      "\\lim_{x\\to\\pm\\infty} f(x)=b\\Rightarrow y=b",
    ],
  ],
  [
    "primitive",
    33,
    [
      "\\int dF=F+C",
      "\\frac{d}{dx}\\int f(x)\\,dx=f(x)",
      "\\int(af+bg)\\,dx=aF+bG+C,\\quad F'=f,\\ G'=g",
    ],
  ],
  [
    "primitive",
    34,
    [
      "\\int\\sinh x\\,dx=\\cosh x+C",
      "\\int\\cosh x\\,dx=\\sinh x+C",
      "\\int\\frac{dx}{\\cosh^2 x}=\\tanh x+C",
      "\\int\\frac{dx}{\\sinh^2 x}=-\\coth x+C,\\quad x\\ne0",
    ],
  ],
  [
    "methods",
    34,
    ["\\int f(ax+b)\\,dx=\\frac{F(ax+b)}a+C,\\quad a\\ne0,\\ F'=f"],
  ],
  ["methods", 35, ["\\int\\ln x\\,dx=x\\ln x-x+C,\\quad x>0"]],
  [
    "rational",
    36,
    [
      "\\int\\frac A{x-a}\\,dx=A\\ln|x-a|+C,\\quad x\\ne a",
      "\\int\\frac A{(x-a)^n}\\,dx=\\frac{A(x-a)^{1-n}}{1-n}+C,\\quad n\\in\\mathbb N,\\ n>1,\\ x\\ne a",
    ],
  ],
  [
    "trig",
    37,
    [
      "t=\\tan(x/2),\\quad dx=\\frac{2\\,dt}{1+t^2}",
      "\\int\\sin^2 x\\,dx=\\frac x2-\\frac{\\sin2x}4+C",
      "\\int\\cos^2 x\\,dx=\\frac x2+\\frac{\\sin2x}4+C",
    ],
  ],
  [
    "radicals",
    38,
    [
      "x=a\\tan t\\Rightarrow\\sqrt{a^2+x^2}=\\frac a{\\cos t},\\quad a>0,\\ |t|<\\pi/2",
      "x=a\\sin t\\Rightarrow\\sqrt{a^2-x^2}=a\\cos t,\\quad a>0,\\ |t|\\le\\pi/2",
    ],
  ],
  [
    "operations",
    4,
    ["A(B+C)=AB+AC", "(AB)C=A(BC)", "(A+B)^T=A^T+B^T", "(AB)^T=B^TA^T"],
  ],
  [
    "determinant",
    11,
    [
      "\\det(A^T)=\\det A",
      "\\det(AB)=\\det A\\det B",
      "\\det(\\lambda A)=\\lambda^n\\det A,\\quad A\\in\\mathbb R^{n\\times n}",
    ],
  ],
  [
    "inverse",
    13,
    [
      "A^{-1}=\\frac{\\operatorname{adj}A}{\\det A},\\quad \\det A\\ne0",
      "(AB)^{-1}=B^{-1}A^{-1}",
      "(A^T)^{-1}=(A^{-1})^T",
      "AX=B\\Rightarrow X=A^{-1}B",
    ],
  ],
  [
    "rank",
    14,
    [
      "\\operatorname{rank}A^T=\\operatorname{rank}A",
      "\\operatorname{rank}(AB)\\le\\min(\\operatorname{rank}A,\\operatorname{rank}B)",
    ],
  ],
  ["cramer", 15, ["x_i=\\frac{\\det A_i}{\\det A},\\quad \\det A\\ne0"]],
  [
    "gauss",
    16,
    [
      "R_i\\leftarrow R_i+cR_j,\\ i\\ne j",
      "\\operatorname{rank}A<\\operatorname{rank}(A\\mid b)\\Rightarrow\\varnothing",
    ],
  ],
  [
    "basis",
    17,
    ["\\vec{AB}+\\vec{BC}=\\vec{AC}", "\\vec a=\\sum_i a_i\\vec e_i"],
  ],
  [
    "dot",
    18,
    [
      "\\operatorname{proj}_b a=\\frac{a\\cdot b}{\\|b\\|^2}b,\\quad b\\ne0",
      "|a\\cdot b|\\le\\|a\\|\\|b\\|",
    ],
  ],
  [
    "cross",
    19,
    [
      "a\\times b=-b\\times a",
      "S_{\\triangle}=\\frac12\\|a\\times b\\|",
      "V_{\\rm tetra}=\\frac16|(a\\times b)\\cdot c|",
      "a\\cdot(b\\times c)=\\det\\begin{pmatrix}a\\\\b\\\\c\\end{pmatrix}",
    ],
  ],
  [
    "numbers",
    20,
    [
      "z\\bar z=|z|^2",
      "\\frac zw=\\frac{z\\bar w}{|w|^2},\\quad w\\ne0",
      "|zw|=|z||w|",
    ],
  ],
  [
    "polar",
    20,
    [
      "x=r\\cos\\varphi,\\quad y=r\\sin\\varphi",
      "|z^n|=|z|^n,\\quad n\\in\\mathbb N",
    ],
  ],
  [
    "line",
    21,
    [
      "y-y_0=k(x-x_0)",
      "Ax+By+C=0,\\quad k=-A/B,\\ B\\ne0",
      "k_1k_2=-1\\iff l_1\\perp l_2",
    ],
  ],
  [
    "plane",
    23,
    [
      "\\frac xa+\\frac yb+\\frac zc=1,\\quad abc\\ne0",
      "d=\\frac{|Ax_0+By_0+Cz_0+D|}{\\sqrt{A^2+B^2+C^2}}",
    ],
  ],
  [
    "intersection",
    24,
    [
      "n\\cdot v=0\\Rightarrow l\\parallel\\pi\\ \\lor\\ l\\subset\\pi",
      "v\\parallel n\\iff l\\perp\\pi",
    ],
  ],
  [
    "conics",
    22,
    [
      "c^2=a^2-b^2,\\ e=c/a<1,\\quad a\\ge b>0",
      "c^2=a^2+b^2,\\ e=c/a>1,\\quad a,b>0",
      "y=\\pm\\frac ba x,\\quad \\frac{x^2}{a^2}-\\frac{y^2}{b^2}=1\\quad(\\text{asymptotes})",
    ],
  ],
  [
    "surfaces",
    25,
    [
      "\\frac{x^2}{a^2}+\\frac{y^2}{b^2}-\\frac{z^2}{c^2}=1",
      "\\frac{z^2}{c^2}-\\frac{x^2}{a^2}-\\frac{y^2}{b^2}=1",
      "\\frac{x^2}{a^2}+\\frac{y^2}{b^2}=\\frac{z^2}{c^2}",
      "2z=\\frac{x^2}p+\\frac{y^2}q",
      "2z=\\frac{x^2}p-\\frac{y^2}q",
      "\\frac{x^2}{a^2}+\\frac{y^2}{b^2}=1",
      "\\frac{x^2}{a^2}-\\frac{y^2}{b^2}=1",
      "y^2=2px",
    ],
  ],
  [
    "conic-reduction",
    22,
    ["x=X+h,\\quad y=Y+k", "2Ah+Bk+D=0,\\quad Bh+2Ck+E=0"],
  ],
  [
    "spectrum",
    26,
    [
      "\\lambda_1+\\lambda_2=\\operatorname{tr}A,\\quad \\lambda_1\\lambda_2=\\det A,\\quad A\\in\\mathbb R^{2\\times2}",
    ],
  ],
  [
    "forms",
    26,
    ["Q(x)=x^TAx,\\quad A=A^T", "Q>0\\iff\\Delta_1,\\ldots,\\Delta_n>0"],
  ],
  [
    "principal-axes",
    26,
    ["U^TU=I,\\quad U^TAU=\\operatorname{diag}(\\lambda_i),\\quad A=A^T"],
  ],
  [
    "metric",
    6,
    ["d(x,y)=0\\iff x=y", "d(x,y)=d(y,x)\\ge0", "|d(x,z)-d(y,z)|\\le d(x,y)"],
  ],
  ["complete", 15, ["x_n\\to x\\Rightarrow\\lim_{m,n\\to\\infty}d(x_n,x_m)=0"]],
  [
    "contraction",
    17,
    ["d(x_n,x_*)\\le\\frac q{1-q}d(x_n,x_{n-1}),\\quad 0\\le q<1"],
  ],
  [
    "compact",
    21,
    [
      "K\\subset X\\ \\mathrm{compact}\\Rightarrow \\forall (x_n)\\subset K\\ \\exists\\,x_{n_k}\\to x\\in K",
    ],
  ],
  [
    "bounded",
    25,
    [
      "\\|T\\|=\\sup_{x\\ne0}\\frac{\\|Tx\\|}{\\|x\\|}",
      "\\|ST\\|\\le\\|S\\|\\|T\\|",
      "\\|T+S\\|\\le\\|T\\|+\\|S\\|",
    ],
  ],
  [
    "fourier",
    30,
    [
      "\\sum_k|\\langle x,e_k\\rangle|^2\\le\\|x\\|^2",
      "\\langle e_i,e_j\\rangle=\\delta_{ij}",
    ],
  ],
  [
    "weak",
    32,
    ["x_n\\rightharpoonup x\\iff \\forall f\\in X^*:\\ f(x_n)\\to f(x)"],
  ],
  [
    "compactop",
    38,
    [
      "K\\ \\mathrm{compact},\\ B\\ \\mathrm{bounded}\\Rightarrow KB,\\ BK\\ \\mathrm{compact}",
    ],
  ],
  ["resolvent", 42, ["R_\\lambda-R_\\mu=(\\mu-\\lambda)R_\\lambda R_\\mu"]],
  [
    "fredholm",
    47,
    [
      "\\ker(I-K)=\\{0\\}\\iff\\operatorname{ran}(I-K)=X,\\quad K:X\\to X\\ \\mathrm{compact}",
    ],
  ],
  [
    "measure",
    51,
    [
      "\\mu(\\varnothing)=0",
      "A\\subset B\\Rightarrow\\mu(A)\\le\\mu(B)",
      "\\mu(A\\cup B)+\\mu(A\\cap B)=\\mu(A)+\\mu(B)",
    ],
  ],
  [
    "measurable",
    55,
    [
      "\\{f\\le c\\}=X\\setminus\\{f>c\\}",
      "\\{|f|>c\\}=\\{f>c\\}\\cup\\{f<-c\\},\\quad c\\ge0",
    ],
  ],
  [
    "convergence",
    58,
    [
      "\\mu\\{|f_n-f|>\\varepsilon\\}\\le\\varepsilon^{-p}\\int|f_n-f|^p\\,d\\mu,\\quad p>0",
    ],
  ],
  [
    "lebesgue",
    61,
    [
      "|f|=f^++f^-,\\quad f=f^+-f^-",
      "\\left|\\int f\\,d\\mu\\right|\\le\\int|f|\\,d\\mu",
    ],
  ],
];
