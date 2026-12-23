function J = jacobiana(articulaciones)
[T, ~, ~, ~] = cinematicaDirecta(articulaciones);
z0 = [0;0;1];       p0 = [0;0;0];
z1 = T{1}(1:3,3);   p1 = T{1}(1:3,4);
z2 = T{2}(1:3,3);
z3 = T{3}(1:3,3);   p3 = T{3}(1:3,4);
pe = T{4}(1:3,4);

J = zeros(6,4);
J(:,1) = [cross(z0, pe - p0); z0];
J(:,2) = [cross(z1, pe - p1); z1];
J(:,3) = [z2; 0; 0; 0];
J(:,4) = [cross(z3, pe - p3); z3];
end
