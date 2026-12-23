function q_deseada = cinematicaInversa(locDeseada)
% robEval v17 - Cartesiano (P P P R)
l1 = 30; l2 = 30; l3 = 30; l4 = 250;
R = locDeseada(1:3,1:3);
p = locDeseada(1:3,4);

% TCP = (q2 + l2,  q3 + l3 - l4,  q1 + l1): cada deslizador mueve un eje
q1 = p(3) - l1;
q2 = p(1) - l2;
q3 = p(2) + l4 - l3;

% q4 gira la herramienta alrededor de -Y: su x = (cos q4, 0, sin q4)
q4 = atan2d(R(3,1), R(1,1));

q_deseada = [q1 q2 q3 q4 0 0];
end
