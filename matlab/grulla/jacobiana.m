function J = jacobiana(articulaciones)
% Grulla: R P P R R -> J de 6x5
T = cinematicaDirecta(articulaciones);
z0 = [0;0;1];      p0 = [0;0;0];
z1 = T{1}(1:3,3);
z2 = T{2}(1:3,3);
z3 = T{3}(1:3,3);  p3 = T{3}(1:3,4);
z4 = T{4}(1:3,3);  p4 = T{4}(1:3,4);
pe = T{5}(1:3,4);

J = zeros(6,5);
J(:,1) = [cross(z0, pe - p0); z0];
J(:,2) = [z1; 0; 0; 0];                 % prismatica
J(:,3) = [z2; 0; 0; 0];                 % prismatica
J(:,4) = [cross(z3, pe - p3); z3];
J(:,5) = [cross(z4, pe - p4); z4];
end
