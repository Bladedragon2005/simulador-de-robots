function q_deseada = cinematicaInversa(locDeseada)
% robEval v17 - Antropomorfico. Desacoplo: muneca -> q1,q2,q3; orientacion -> q4,q5,q6
l1 = 100; l2 = 300; l3 = 200; l4 = 50;
R = locDeseada(1:3,1:3);
p = locDeseada(1:3,4);

% 1) centro de la muneca: retrocedo l4 por el eje z de la herramienta
pw = p - l4*R(:,3);

% 2) q1: hacia donde mira el robot visto desde arriba
q1 = atan2d(pw(2), pw(1));

% 3) brazo plano de 2 eslabones (l2 y l3) en el plano vertical de q1
r = sqrt(pw(1)^2 + pw(2)^2);      % distancia horizontal
h = pw(3) - l1;                   % altura sobre el hombro
c = (r^2 + h^2 - l2^2 - l3^2) / (2*l2*l3);
c = max(-1, min(1, c));
b = -atan2d(sqrt(1 - c^2), c);    % angulo del codo (en Home b = -90)
q3 = b + 90;
q2 = atan2d(h, r) - atan2d(l3*sind(b), l2 + l3*cosd(b)) - 90;

% 4) q4,q5,q6: R36 = R03' * R es un Euler ZYZ
T = cinematicaDirecta([q1 q2 q3 0 0 0]);
rr = T{3}(1:3,1:3)' * R;
if hypot(rr(1,3), rr(2,3)) < 1e-9     % singularidad: q5 = 0
    q4 = 0;  q5 = 0;  q6 = atan2d(rr(2,1), rr(1,1));
else
    q5 = atan2d(hypot(rr(1,3), rr(2,3)), rr(3,3));
    q4 = atan2d(rr(2,3), rr(1,3));
    q6 = atan2d(rr(3,2), -rr(3,1));
end

q_deseada = [q1 q2 q3 q4 q5 q6];
end
