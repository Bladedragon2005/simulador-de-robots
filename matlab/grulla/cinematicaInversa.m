function q_deseada = cinematicaInversa(locDeseada)
% Grulla (R P P R R)
d1 = 400; d2 = 250; d3 = 150;
z = locDeseada(1:3,3);            % flecha azul
p = locDeseada(1:3,4);

% 1) muneca: retrocedo d3 por la flecha azul
pw = p - d3*z;

% 2) q1: direccion de la muneca vista desde arriba
q1 = atan2d(pw(2), pw(1));

% 3) las dos prismaticas: altura y distancia al eje
q2 = pw(3) - d1;
q3 = sqrt(pw(1)^2 + pw(2)^2) - d2;

% 4) q4: inclinacion de la herramienta en el plano del brazo
haciaFuera = cosd(q1)*z(1) + sind(q1)*z(2);
q4 = atan2d(-haciaFuera, -z(3));

% 5) q5: lo que falta por girar alrededor de la herramienta
T = cinematicaDirecta([q1 q2 q3 q4 0 0]);
rr = T{4}(1:3,1:3)' * locDeseada(1:3,1:3);
q5 = atan2d(rr(2,1), rr(1,1));

q_deseada = [q1 q2 q3 q4 q5 0];
end
