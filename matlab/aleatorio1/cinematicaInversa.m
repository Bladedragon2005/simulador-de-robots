function q_deseada = cinematicaInversa(locDeseada)
% robEval v17 - Aleatorio1. Se usa la posicion Y la orientacion deseadas.
d1 = 400; d2 = 300; d3 = 200;
R  = locDeseada(1:3,1:3);
p  = locDeseada(1:3,4);
x3 = R(:,1);                      % eje x del extremo (direccion del ultimo eslabon)
z3 = R(:,3);                      % eje z del extremo (= eje del motor 3)

% 1) direccion del brazo de 300: p = hombro + d2*x2 + d3*x3
hombro = [0; 0; d1];
x2 = (p - hombro - d3*x3) / d2;

% 2) q2: x2 = (c2*c1, c2*s1, s2)  y  z3 = (s2*c1, s2*s1, -c2)
q2 = atan2d(x2(3), -z3(3));

% 3) q1: direccion horizontal del brazo
c2 = cosd(q2); s2 = sind(q2);
q1 = atan2d(c2*x2(2) + s2*z3(2), c2*x2(1) + s2*z3(1));

% 4) q3: angulo de x3 medido en el plano (x2, y2), con y2 = (s1, -c1, 0)
y2 = [sind(q1); -cosd(q1); 0];
q3 = atan2d(dot(x3, y2), dot(x3, x2));

q_deseada = [q1 q2 q3 0 0 0];
end
