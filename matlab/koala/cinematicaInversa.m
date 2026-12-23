function q_deseada = cinematicaInversa(locDeseada)
% Koala (P R R R R R). Desacoplo: muneca -> q1,q2,q3; orientacion -> q4,q5,q6
d1 = 350; d2 = 250; d3 = 200; d4 = 100;
R = locDeseada(1:3,1:3);
p = locDeseada(1:3,4);

% 1) muneca: retrocedo d4 por la flecha azul
pw = p - d4*R(:,3);

% 2) q1: la altura solo la cambia el ascensor
q1 = pw(3) - d1;

% 3) q3 y q2: brazo de dos tramos visto desde arriba (teorema del coseno)
c3 = (pw(1)^2 + pw(2)^2 - d2^2 - d3^2) / (2*d2*d3);
c3 = max(-1, min(1, c3));
q3 = acosd(c3);
q2 = atan2d(pw(2), pw(1)) - atan2d(d3*sind(q3), d2 + d3*cosd(q3));

% 4) q4,q5,q6: R36 = R03' * R es un Euler ZYZ
T = cinematicaDirecta([q1 q2 q3 0 0 0]);
rr = T{3}(1:3,1:3)' * R;
if sqrt(rr(1,3)^2 + rr(2,3)^2) < 1e-9     % singularidad: q5 = 0
    q4 = 0;  q5 = 0;  q6 = atan2d(rr(2,1), rr(1,1));
else
    q5 = atan2d(sqrt(rr(1,3)^2 + rr(2,3)^2), rr(3,3));
    q4 = atan2d(rr(2,3), rr(1,3));
    q6 = atan2d(rr(3,2), -rr(3,1));
end

q_deseada = [q1 q2 q3 q4 q5 q6];
end
