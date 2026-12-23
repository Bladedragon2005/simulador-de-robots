function q_deseada = cinematicaInversa(locDeseada)
% Camaleon (R R P R R R). Desacoplo: muneca -> q1,q2,q3; orientacion -> q4,q5,q6
d1 = 400; d2 = 350; d3 = 100;
R = locDeseada(1:3,1:3);
p = locDeseada(1:3,4);

% 1) muneca: retrocedo d3 por la flecha azul
pw = p - d3*R(:,3);

% 2) q1: direccion de la muneca vista desde arriba
q1 = atan2d(pw(2), pw(1));

% 3) q2 y q3: el brazo visto de lado
r = sqrt(pw(1)^2 + pw(2)^2);      % distancia horizontal
h = pw(3) - d1;                   % altura sobre el hombro
q2 = atan2d(h, r);
q3 = sqrt(r^2 + h^2) - d2;        % lo que se ha estirado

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
