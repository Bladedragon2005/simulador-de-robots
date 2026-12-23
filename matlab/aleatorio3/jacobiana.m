function J = jacobiana(articulaciones)
% robEval v17 - Aleatorio3: R P R R R R -> J de 6x6
T = cinematicaDirecta(articulaciones);
z0 = [0;0;1];      p0 = [0;0;0];
z1 = T{1}(1:3,3);
z2 = T{2}(1:3,3);  p2 = T{2}(1:3,4);
z3 = T{3}(1:3,3);  p3 = T{3}(1:3,4);
z4 = T{4}(1:3,3);  p4 = T{4}(1:3,4);
z5 = T{5}(1:3,3);  p5 = T{5}(1:3,4);
pe = T{6}(1:3,4);

J = zeros(6,6);
J(:,1) = [cross(z0, pe - p0); z0];
J(:,2) = [z1; 0; 0; 0];                 % prismatica: v = eje, w = 0
J(:,3) = [cross(z2, pe - p2); z2];
J(:,4) = [cross(z3, pe - p3); z3];
J(:,5) = [cross(z4, pe - p4); z4];
J(:,6) = [cross(z5, pe - p5); z5];
end
