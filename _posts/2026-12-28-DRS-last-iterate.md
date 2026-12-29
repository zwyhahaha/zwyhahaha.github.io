---
layout:     post
title:      Last-Iterate Convergence of DRS for Any Stepsize
subtitle:
date:       2026-12-28
author:     Wanyu Zhang
header-img:
catalog:    true
tags:
    - Optimization
---

How large can the stepsize of Douglas-Rachford splitting (DRS) be before we lose the $o(1/k)$ rate of the last iterate? Davis and Yin left this as an open question in 2014. This post first reviews what is known, then presents a new result obtained with the help of ChatGPT: **the rate holds for every fixed stepsize**. The proof uses a simple potential function, the Douglas-Rachford envelope plus a multiple of the squared residual.

## The open problem

Consider

$$
\min_u\; F(u):=f(u)+g(u),
$$

where $f$ is convex and $L$-smooth with $L>0$, and $g$ is proper, closed, and convex. Assume that a minimizer exists and let $F_{\star}$ be the optimal value. With a fixed stepsize $\gamma>0$, DRS iterates

$$
\begin{aligned}
v_k&=\operatorname{prox}_{\gamma f}(x_k),\\
q_k&=\operatorname{prox}_{\gamma g}(2v_k-x_k),\\
x_{k+1}&=x_k-r_k,\qquad r_k:=v_k-q_k.
\end{aligned}
$$

We measure the last iterate in two ways: the objective gap $F(q_k)-F_{\star}$ and the residual $\lVert r_k\rVert$. The gap is evaluated at $q_k$ because this point always lies in the domain of $g$.

DRS converges for every $\gamma>0$, so there is no stepsize limit for convergence itself. The *rate* of the last iterate is less clear. [Davis and Yin](https://arxiv.org/abs/1407.5210) proved that both quantities are $o(1/k)$ when $\gamma L<\kappa\approx1.247$. For comparison, forward-backward splitting achieves these rates for all $\gamma L<2$. They wrote in Remark 3.1:

> It is an open question whether $\kappa$ can be improved for the DRS algorithm.

Earlier this month, [Liu and Hu](https://arxiv.org/abs/2612.01305) answered part of the question. They extended the range for the objective gap to $\gamma L\leq 15/7\approx2.14$. In this range they also proved the sharp bound $R_1^2/(4\gamma N)$ after $N\geq2$ iterations, where $R_1$ is the initial distance to the fixed point associated with a minimizer. They did not prove a rate for the residual.

For the residual, a recent [AI-assisted release](https://evidencepress.org/releases/douglas-rachford-exact-parameter-thresholds/) (not peer reviewed) reports the sharp bound $\lVert r_N\rVert\leq R_1/N$ for $\gamma L\leq2.838$. It did not prove a rate for the objective gap.

## The new result

We prove that for any fixed stepsize, both the objective gap and the residual of the last iterate converge at the rate $o(1/k)$.

> **Theorem 1.** For every fixed $\gamma>0$, on each fixed problem instance,
>
> $$
> F(q_k)-F_{\star}=o(1/k),\qquad \|r_k\|=o(1/k).
> $$

The table compares it with the known last-iterate rates.

| Result | Stepsize | Objective gap | Residual |
|:---|:---|:---|:---|
| Classical | any $\gamma>0$ | $o(1/k)$, best iterate only | $o(1/\sqrt{k})$ |
| Davis and Yin, Theorems 3.2 and 3.3 | $\gamma L<1.247$ | $o(1/k)$ | $o(1/k)$ |
| Liu and Hu, Corollary 7 | $\gamma L\leq15/7$ | $o(1/k)$ | not studied |
| AI-assisted release, Theorem 2 | $\gamma L\leq2.838$ | not studied | $O(1/k)$ |
| **This post** | **any $\gamma>0$** | $o(1/k)$ | $o(1/k)$ |

**Remark.** The stepsize affects the constant, but not the rate. The proof of Theorem 1 also gives explicit bounds for every $N\geq1$:

$$
\begin{aligned}
\gamma(F(q_N)-F_\star)&\leq c\,\tfrac{R_1^2}{N},\qquad
\|r_N\|\leq\sqrt{2c}\,\tfrac{R_1}{N},\\
c&:=2+\tfrac32\gamma L+\sqrt{\gamma L/2}.
\end{aligned}
$$

These constants are not tight. For $\gamma L\leq15/7$ and $N\geq2$, the objective bound of Liu and Hu is sharper.

## New potential function and proof

We drop the index $k$ and use a superscript $+$ for the next iteration. A natural potential function is the [Douglas-Rachford envelope](https://arxiv.org/abs/1407.6723), which can be written as

$$
E_\gamma(x)=f(v)+\langle\nabla f(v),q-v\rangle+g(q)+\tfrac{1}{2\gamma}\|r\|^2.
$$

However, the envelope is an exact surrogate for the original problem only under the condition $\gamma L<1$ (see my [earlier post](https://zwyhahaha.github.io/2026/06/10/envelope-function-for-extended-drs/)). For a larger stepsize, it can be unbounded below and can even increase along the iterates. In contrast, the residual norm $\lVert r\rVert$ is nonincreasing for every $\gamma>0$. This suggests adding a multiple of the squared residual to the envelope.

Our key technique is to identify a corrected potential function:

$$
\boxed{
\Phi:=\gamma\bigl(E_\gamma(x)-F_\star\bigr)+C\|r\|^2,\qquad
C:=\tfrac32+\gamma L+\sqrt{\gamma L/2}.
}
$$

With this correction, the condition $\gamma L<1$ is no longer needed: for every $\gamma>0$, $\Phi$ dominates the objective gap, as shown in (3) below, and it decreases at every iteration. The constant $C$ appears only in the analysis. DRS does not need to know $L$ or evaluate the envelope.

> **Lemma 1 (descent).** For every $\gamma>0$,
>
> $$
> \Phi-\Phi^+\geq\|r\|^2. \tag{1}
> $$
>
> Moreover, $\lVert r^+\rVert\leq\lVert r\rVert$.

<details markdown="1">
<summary style="cursor: pointer; display: list-item;"><strong>Proof of Lemma 1</strong> (click to expand)</summary>

Let $D:=\lVert r\rVert^2-\lVert r^+\rVert^2$ be the decrease of the squared residual. We first show that $D$ controls how much the residual and the gradient change in one step. We then use $D$ to bound the increase of the envelope.

**Step 1: write the changes in terms of $r$ and the gradient.** Let $a=\gamma\nabla f(v)$. The optimality conditions of the two proximal steps are

$$
x=v+a,\qquad r-a\in\gamma\,\partial g(q).
$$

Denote the changes in one step by $h=a-a^+$ and $d=r-r^+$. Since $x^+=x-r$, we have

$$
v-v^+=r-h,\qquad v^+-q=h,\qquad q-q^+=r^+-h.
$$

**Step 2: bound the changes by $D$.** Let $H:=\langle h,v-v^+\rangle$. Since $\partial g$ is monotone,

$$
\begin{aligned}
0&\leq\langle (r-a)-(r^+-a^+),\,q-q^+\rangle\\
&=\langle d-h,\,r^+-h\rangle\\
&=\langle d,r^+\rangle-H\\
&=\tfrac12\bigl(D-\|d\|^2\bigr)-H.
\end{aligned}
$$

Since $f$ is convex and $L$-smooth, $\nabla f$ is cocoercive, which gives $\lVert h\rVert^2\leq\gamma L\,H$. Together,

$$
\|d\|^2+2H\leq D,\qquad \|h\|^2\leq\gamma L\,H. \tag{2}
$$

In particular $H\geq0$ and $D\geq0$, so the residual norm is nonincreasing.

**Step 3: bound the increase of the envelope.** Let $e=\gamma(E_\gamma(x)-F_{\star})$. By the definition of the envelope,

$$
\begin{aligned}
e^+-e={}&\gamma\bigl(f(v^+)-f(v)\bigr)+\gamma\bigl(g(q^+)-g(q)\bigr)\\
&+\langle a^+,q^+-v^+\rangle-\langle a,q-v\rangle-\tfrac D2.
\end{aligned}
$$

We bound the two function differences separately.

- *For $f$*, let $B_f(u,v)=f(u)-f(v)-\langle\nabla f(v),u-v\rangle$ be the Bregman divergence of $f$. It is nonnegative, and $\gamma B_f(v^+,v)+\gamma B_f(v,v^+)=H$. Hence $\gamma B_f(v^+,v)\leq H$, that is,

  $$
  \gamma\bigl(f(v^+)-f(v)\bigr)\leq H+\langle a,v^+-v\rangle.
  $$

- *For $g$*, the subgradient $r^+-a^+\in\gamma\,\partial g(q^+)$ gives

  $$
  \gamma\bigl(g(q^+)-g(q)\bigr)\leq-\langle r^+-a^+,\,q-q^+\rangle.
  $$

After adding the two bounds, the terms with $a$ and $a^+$ combine into $\langle a-a^+,v^+-q\rangle=\lVert h\rVert^2$. Using $q-q^+=r^+-h$ for the remaining term,

$$
e^+-e\leq H+\|h\|^2-\|r^+\|^2+\langle r^+,h\rangle-\tfrac D2.
$$

Now replace $r^+$ by $r$. We have $\lVert r^+\rVert^2=\lVert r\rVert^2-D$. Also, $v-v^+=r-h$ gives $\langle r,h\rangle=H+\lVert h\rVert^2$, so $\langle r^+,h\rangle=H+\lVert h\rVert^2-\langle d,h\rangle$. Therefore

$$
e^+-e\leq-\|r\|^2+\tfrac D2+2H+2\|h\|^2-\langle d,h\rangle.
$$

By (2), each of the last three terms is at most a multiple of $D$:

$$
2H\leq D,\qquad 2\|h\|^2\leq\gamma L\,D,\qquad
-\langle d,h\rangle\leq\|d\|\,\|h\|\leq\sqrt{\gamma L/2}\,D.
$$

Adding them up gives

$$
e^+-e\leq-\|r\|^2+\Bigl(\tfrac32+\gamma L+\sqrt{\gamma L/2}\Bigr)D=-\|r\|^2+CD.
$$

Since $\Phi=e+C\lVert r\rVert^2$, this is exactly (1). $\square$

</details>

### Proof of Theorem 1

**Step 1: sandwich the potential.** Fix a minimizer $z_{\star}$. Let $a=\gamma\nabla f(v)$, $a_{\star}=\gamma\nabla f(z_{\star})$, and $x_{\star}=z_{\star}+a_{\star}$, which is a fixed point of DRS. Let $R=\lVert x-x_{\star}\rVert$ and $e=\gamma(E_\gamma(x)-F_{\star})$, and let $B_f(u,v)=f(u)-f(v)-\langle\nabla f(v),u-v\rangle$ be the Bregman divergence of $f$. The smoothness of $f$ at $v$ and the convexity of $g$ at $q$ give

$$
\begin{aligned}
\gamma(F(q)-F_\star)&\leq e+\tfrac{\gamma L-1}{2}\|r\|^2,\\
e&\leq\langle r,q-z_\star\rangle+\tfrac12\|r\|^2-\gamma B_f(z_\star,v).
\end{aligned}
$$

Substitute $q-z_{\star}=x-x_{\star}-r-(a-a_{\star})$ and $\gamma B_f(z_{\star},v)\geq\lVert a-a_{\star}\rVert^2/(2\gamma L)$, then complete the square in $a-a_{\star}$. With $b:=C+(\gamma L-1)/2$,

$$
0\leq\gamma(F(q)-F_\star)\leq\Phi\leq\langle r,x-x_\star\rangle+b\|r\|^2. \tag{3}
$$

**Step 2: sum the potential.** The map $x\mapsto x-2r$ is a composition of two nonexpansive reflections and fixes $x_{\star}$. Hence $\langle r,x-x_{\star}\rangle\geq\lVert r\rVert^2$, and

$$
R^2-(R^+)^2=2\langle r,x-x_\star\rangle-\|r\|^2\geq\|r\|^2. \tag{4}
$$

Thus $\sum_k\lVert r_k\rVert^2\leq R_1^2$. Combining (3) with the equality in (4),

$$
2\Phi_k\leq R_k^2-R_{k+1}^2+(1+2b)\|r_k\|^2
\quad\Longrightarrow\quad
\sum_{k\geq1}\Phi_k\leq(1+b)R_1^2.
$$

Since $\Phi_k$ is nonincreasing and summable,

$$
\tfrac k2\,\Phi_k\leq\sum_{i=\lceil k/2\rceil}^{k}\Phi_i\longrightarrow0.
$$

By (3), the objective gap is $o(1/k)$.

**Step 3: sum again for the residual.** Multiply (1) by $k$ and sum:

$$
\sum_{k=1}^{N}k\|r_k\|^2\leq\sum_{k=1}^{N}k(\Phi_k-\Phi_{k+1})
\leq\sum_{k=1}^{N}\Phi_k\leq(1+b)R_1^2.
$$

The residual norm is nonincreasing by Lemma 1, so

$$
\tfrac{k^2}{4}\|r_k\|^2\leq\sum_{i=\lceil k/2\rceil}^{k}i\|r_i\|^2\longrightarrow0.
$$

This gives $\lVert r_k\rVert=o(1/k)$ and proves Theorem 1. $\square$

## References

1. Damek Davis and Wotao Yin. [Faster Convergence Rates of Relaxed Peaceman-Rachford and ADMM under Regularity Assumptions](https://arxiv.org/abs/1407.5210), Mathematics of Operations Research, 2017.
2. Kang Liu and Jianchen Hu. [Sharp Last-Iterate Objective Bounds for Douglas–Rachford Splitting](https://arxiv.org/abs/2612.01305), 2026.
3. Panagiotis Patrinos, Lorenzo Stella, and Alberto Bemporad. [Douglas-Rachford Splitting: Complexity Estimates and Accelerated Variants](https://arxiv.org/abs/1407.6723), 2014.
4. Evidence Press. [Exact Relaxation and Stepsize Thresholds for the Sharp Douglas-Rachford Residual Bound](https://evidencepress.org/releases/douglas-rachford-exact-parameter-thresholds/), 2026.
