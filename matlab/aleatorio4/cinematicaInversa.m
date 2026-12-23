function q_deseada = cinematicaInversa(locDeseada)
% robEval v17 - Aleatorio4 (R P R R). Se usa la orientacion deseada.
l1 = 400; l2 = 300; l3 = 20; l4 = 200; l5 = 100;
R  = locDeseada(1:3,1:3);
p  = locDeseada(1:3,4);
x4 = R(:,1);          % direccion del ultimo brazo (de q4 al TCP)
z3 = R(:,3);          % eje del motor 4 (= z de la herramienta)
P3 = p - l5*x4;       % punto del eje del motor 4

% q1: el eje de q3 (horizontal, u) es perpendicular al eje de q4 -> 2 candidatos
q1a = atan2d(-z3(1), z3(2));
[erra, qa] = resto(q1a,       z3, x4, P3, l1, l2, l3, l4);
[errb, qb] = resto(q1a + 180, z3, x4, P3, l1, l2, l3, l4);
if erra <= errb
    q_deseada = [qa 0 0];
else
    q_deseada = [qb 0 0];
end
end

function [err, q] = resto(q1, z3, x4, P3, l1, l2, l3, l4)
u  = [cosd(q1); sind(q1); 0];     % eje del deslizador y de q3
x2 = [-sind(q1); cosd(q1); 0];    % direccion del brazo de 300
x3 = cross(u, z3);                % direccion del brazo de 200
O2 = P3 - l4*x3;                  % donde esta el carro (q3)
% el carro tiene que estar a 400 de altura y a 300 de lado: si no, este q1 no vale
err = abs(O2(3) - l1) + abs(dot(O2 - [0;0;l1], x2) - l2);
q2 = dot(O2 - [0;0;l1], u) - l3;
q3 = atan2d(-dot(x3, x2), x3(3));
y3 = cross(z3, x3);
q4 = atan2d(dot(x4, y3), dot(x4, x3));
q  = [q1 q2 q3 q4];
end
